import { type NextRequest, NextResponse } from "next/server"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const supabase = await getSupabaseServerClient()
    const formData = await request.formData()

    // 1. Ler TODOS os campos do formulário
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const profession = formData.get("profession") as string
    const specialty = formData.get("specialty") as string // <-- CAMPO QUE FALTAVA
    const desiredElements = formData.get("desiredElements") as string // <-- CAMPO QUE FALTAVA

    if (!name || !email || !profession || !specialty || !desiredElements) {
      return NextResponse.json({ error: "Dados do formulário incompletos" }, { status: 400 })
    }

    // Create submission record
    const { data: submission, error: submissionError } = await supabase
      .from("submissions")
      .insert({
        user_name: name,
        user_email: email,
        specialty: profession, // Coluna 'specialty' no DB recebe a 'profession' do form
        user_specialty: specialty, // Coluna 'user_specialty' no DB recebe a 'specialty' do form
        desired_elements: desiredElements, // Coluna 'desired_elements' no DB recebe 'desiredElements' do form
        status: "pending",
      })
      .select()
      .single()

    if (submissionError) throw submissionError

    // Upload photos to Supabase Storage
    const photoUrls: string[] = []
    const entries = Array.from(formData.entries())

    for (const [key, value] of entries) {
      if (key.startsWith("photo-") && value instanceof File) {
        const file = value
        const fileName = `${submission.id}/${Date.now()}-${file.name}`

        const { data: uploadData, error: uploadError } = await supabase.storage.from("photos").upload(fileName, file)

        if (uploadError) {
          console.error("[v0] Upload error:", uploadError)
          continue
        }

        const {
          data: { publicUrl },
        } = supabase.storage.from("photos").getPublicUrl(fileName)

        photoUrls.push(publicUrl)

        // Save photo record
        await supabase.from("photos").insert({
          submission_id: submission.id,
          photo_type: "original",
          photo_url: publicUrl,
        })
      }
    }

    return NextResponse.json({
      success: true,
      submissionId: submission.id,
      photoCount: photoUrls.length,
    })
  } catch (error) {
    console.error("[v0] API Error:", error)
    return NextResponse.json({ error: "Failed to create submission" }, { status: 500 })
  }
}

export async function GET() {
  try {
    const supabase = await getSupabaseServerClient()

    const { data: submissions, error } = await supabase
      .from("submissions")
      .select(
        `
        *,
        photos (*)
      `,
      )
      .order("created_at", { ascending: false })

    if (error) throw error

    return NextResponse.json({ submissions })
  } catch (error) {
    console.error("[v0] API Error:", error)
    return NextResponse.json({ error: "Failed to fetch submissions" }, { status: 500 })
  }
}