import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, MapPin, Phone } from "lucide-react"

export function Contact() {
  return (
    <section id="contato" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Entre em Contato</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Vamos trabalhar juntos? Estou sempre aberto a novas oportunidades e colaborações.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Email</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CardDescription>
                <a href="mailto:seu-email@example.com" className="hover:text-primary transition-colors">
                  seu-email@example.com
                </a>
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Telefone</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CardDescription>
                <a href="tel:+5511999999999" className="hover:text-primary transition-colors">
                  +55 (11) 99999-9999
                </a>
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Localização</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CardDescription>São Paulo, Brasil</CardDescription>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" asChild>
            <a href="mailto:seu-email@example.com">Enviar Mensagem</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
