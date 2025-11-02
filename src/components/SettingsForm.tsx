"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"
import { useAppStore } from "@/lib/store"
import { CheckCircle2 } from "lucide-react"

export function SettingsForm() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const settings = useAppStore((state) => state.settings)
  const updateSettings = useAppStore((state) => state.updateSettings)

  const [formData, setFormData] = useState({
    notifications: settings.notifications,
    emailAlerts: settings.emailAlerts,
    theme: settings.theme,
    language: settings.language,
    timezone: settings.timezone,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSuccess(false)
    setLoading(true)

    // Simular petición al backend
    await new Promise((resolve) => setTimeout(resolve, 1500))

    updateSettings(formData)
    setLoading(false)
    setSuccess(true)

    // Ocultar mensaje de éxito después de 3 segundos
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {success && (
        <Alert className="border-green-500 bg-green-50">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            Configuración guardada exitosamente
          </AlertDescription>
        </Alert>
      )}

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Notificaciones</h3>

        <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
          <div className="space-y-0.5">
            <Label htmlFor="notifications" className="text-base">
              Notificaciones Push
            </Label>
            <p className="text-sm text-muted-foreground">
              Recibe notificaciones sobre actualizaciones de proyectos
            </p>
          </div>
          <Switch
            id="notifications"
            checked={formData.notifications}
            onCheckedChange={(checked) =>
              setFormData({ ...formData, notifications: checked })
            }
            disabled={loading}
          />
        </div>

        <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
          <div className="space-y-0.5">
            <Label htmlFor="emailAlerts" className="text-base">
              Alertas por Email
            </Label>
            <p className="text-sm text-muted-foreground">
              Recibe alertas importantes por correo electrónico
            </p>
          </div>
          <Switch
            id="emailAlerts"
            checked={formData.emailAlerts}
            onCheckedChange={(checked) =>
              setFormData({ ...formData, emailAlerts: checked })
            }
            disabled={loading}
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Preferencias</h3>

        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="theme">Tema</Label>
            <Select
              value={formData.theme}
              onValueChange={(value) => setFormData({ ...formData, theme: value })}
              disabled={loading}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Claro</SelectItem>
                <SelectItem value="dark">Oscuro</SelectItem>
                <SelectItem value="system">Sistema</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="language">Idioma</Label>
            <Select
              value={formData.language}
              onValueChange={(value) => setFormData({ ...formData, language: value })}
              disabled={loading}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="pt">Português</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="timezone">Zona Horaria</Label>
            <Select
              value={formData.timezone}
              onValueChange={(value) => setFormData({ ...formData, timezone: value })}
              disabled={loading}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="America/Lima">Lima (GMT-5)</SelectItem>
                <SelectItem value="America/New_York">Nueva York (GMT-5)</SelectItem>
                <SelectItem value="America/Mexico_City">Ciudad de México (GMT-6)</SelectItem>
                <SelectItem value="America/Buenos_Aires">Buenos Aires (GMT-3)</SelectItem>
                <SelectItem value="Europe/Madrid">Madrid (GMT+1)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => setFormData(settings)}
          disabled={loading}
        >
          Restablecer
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? (
            <>
              <Spinner className="mr-2 h-4 w-4" />
              Guardando...
            </>
          ) : (
            "Guardar Cambios"
          )}
        </Button>
      </div>
    </form>
  )
}