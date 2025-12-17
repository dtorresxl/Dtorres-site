import { Github, Linkedin, Mail, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="max-w-4xl w-full space-y-8 text-center">
        <div className="flex justify-center mb-8">
          <div className="relative w-48 h-48 rounded-full overflow-hidden ring-4 ring-primary/20">
            <Image
              src="/images/menino-escritorio-programacao.png"
              alt="Danilo Willy"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">Danilo Willy</h1>
          <p className="text-xl md:text-2xl text-muted-foreground">Desenvolvedor Full Stack</p>
        </div>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
          Criando experiências digitais incríveis com código limpo e design moderno. Apaixonado por transformar ideias
          em realidade através da tecnologia.
        </p>

        <div className="flex items-center justify-center gap-4 pt-4">
          <Button variant="ghost" size="icon" asChild>
            <a href="https://github.com/dtorresxl" target="_blank" rel="noopener noreferrer">
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="https://www.linkedin.com/in/danilo-willy-211689273/" target="_blank" rel="noopener noreferrer">
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="https://www.instagram.com/dtorres08_/" target="_blank" rel="noopener noreferrer">
              <Instagram className="h-5 w-5" />
              <span className="sr-only">Instagram</span>
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="mailto:danilowillymoreira013@gmail.com">
              <Mail className="h-5 w-5" />
              <span className="sr-only">Email</span>
            </a>
          </Button>
        </div>

        <div className="flex items-center justify-center gap-4 pt-8">
          <Button size="lg" asChild>
            <a href="https://github.com/dtorresxl" target="_blank" rel="noopener noreferrer">
              Ver Portfólio
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
