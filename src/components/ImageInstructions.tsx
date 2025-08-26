import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, Image as ImageIcon, Upload } from "lucide-react"

export function ImageInstructions() {
  return (
    <Card className="border-2 border-orange-200 bg-orange-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-orange-800">
          <AlertCircle className="h-5 w-5" />
          Imagens Pendentes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 text-orange-700">
          <p className="font-medium">
            Para completar o site, adicione as seguintes imagens nas pastas correspondentes:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold flex items-center gap-1">
                <ImageIcon className="h-4 w-4" />
                Logos
              </h4>
              <ul className="text-sm space-y-1 ml-5">
                <li>• <code>public/images/logos/logo-principal.png</code></li>
                <li>• <code>public/images/logos/logo-circular.png</code></li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-semibold flex items-center gap-1">
                <ImageIcon className="h-4 w-4" />
                Fotos
              </h4>
              <ul className="text-sm space-y-1 ml-5">
                <li>• <code>public/images/fotos/dra-ingrid-bebe-crianca.jpg</code></li>
                <li>• <code>public/images/fotos/dra-ingrid-minnie.jpg</code></li>
                <li>• <code>public/images/fotos/dra-ingrid-boneco-azul.jpg</code></li>
                <li>• <code>public/images/fotos/crianca-avental-stitch.jpg</code></li>
                <li>• <code>public/images/fotos/resultado-antes-depois.jpg</code></li>
              </ul>
            </div>
          </div>
          
          <div className="bg-orange-100 p-3 rounded-lg">
            <p className="text-sm">
              <Upload className="h-4 w-4 inline mr-1" />
              <strong>Como adicionar:</strong> Salve as imagens enviadas no chat nas pastas correspondentes com os nomes exatos listados acima.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}