import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github } from "lucide-react"

const projects = [
  {
    title: "Portfólio de Fotos",
    description: "Galeria de fotos com design moderno e responsivo.",
    tags: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/dtorresxl/portifoliodefotos",
  },
  {
    title: "First",
    description: "Primeiro projeto de desenvolvimento web.",
    tags: ["HTML", "CSS"],
    githubUrl: "https://github.com/dtorresxl/first",
  },
  {
    title: "Cadastro AMB",
    description: "Sistema de cadastro desenvolvido com TypeScript.",
    tags: ["TypeScript", "React"],
    githubUrl: "https://github.com/dtorresxl/Cadastro-AMB",
  },
  {
    title: "CalculaUp",
    description: "Aplicativo de calculadora interativa.",
    tags: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/dtorresxl/CalculaUp",
  },
  {
    title: "Torres Imports",
    description: "Website de importação com design responsivo.",
    tags: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/dtorresxl/Torres-Imports",
  },
  {
    title: "CSS Grid",
    description: "Projeto de estudo de CSS Grid Layout.",
    tags: ["HTML", "CSS"],
    githubUrl: "https://github.com/dtorresxl/css-grid",
  },
  {
    title: "Calculadora",
    description: "Calculadora funcional com interface moderna.",
    tags: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/dtorresxl/calculadora",
  },
  {
    title: "Mobile First",
    description: "Projeto focado em design mobile first.",
    tags: ["HTML", "CSS"],
    githubUrl: "https://github.com/dtorresxl/mobile-first",
  },
]

export function Portfolio() {
  return (
    <section id="portfolio" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-balance">Portfólio</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-balance">{project.title}</CardTitle>
                <CardDescription className="text-pretty">{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <Button size="sm" variant="outline" asChild className="w-full bg-transparent">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    Ver no GitHub
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
