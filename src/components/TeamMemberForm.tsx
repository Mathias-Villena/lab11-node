"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useAppStore } from "@/lib/store"
import { TeamMember } from "@/lib/types"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { CalendarIcon } from "lucide-react"

interface TeamMemberFormProps {
  member?: TeamMember
  mode?: "create" | "edit"
}

export function TeamMemberForm({ member, mode = "create" }: TeamMemberFormProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [date, setDate] = useState<Date | undefined>(
    member?.birthdate ? new Date(member.birthdate) : undefined
  )
  const [formData, setFormData] = useState({
    name: member?.name || "",
    email: member?.email || "",
    role: member?.role || "",
    position: member?.position || "",
    phone: member?.phone || "",
    projectId: member?.projectId || "",
    isActive: member?.isActive ?? true,
  })

  const addTeamMember = useAppStore((state) => state.addTeamMember)
  const updateTeamMember = useAppStore((state) => state.updateTeamMember)
  const projects = useAppStore((state) => state.projects)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validación
    if (!formData.name || !formData.email || !formData.role || !formData.position || !date) {
      setError("Por favor completa todos los campos obligatorios")
      return
    }

    // Validar email
    if (!formData.email.includes("@")) {
      setError("Por favor ingresa un email válido")
      return
    }

    // Simular petición al backend
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    if (mode === "create") {
      addTeamMember({
        userId: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        role: formData.role,
        position: formData.position,
        birthdate: format(date, "yyyy-MM-dd"),
        phone: formData.phone,
        projectId: formData.projectId,
        isActive: formData.isActive,
      })
    } else if (member) {
      updateTeamMember(member.userId, {
        name: formData.name,
        email: formData.email,
        role: formData.role,
        position: formData.position,
        birthdate: format(date, "yyyy-MM-dd"),
        phone: formData.phone,
        projectId: formData.projectId,
        isActive: formData.isActive,
      })
    }

    setLoading(false)
    setFormData({ name: "", email: "", role: "", position: "", phone: "", projectId: "", isActive: true })
    setDate(undefined)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {mode === "create" ? (
          <Button>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mr-2 h-4 w-4"
            >
              <path d="M5 12h14" />
              <path d="M12 5v14" />
            </svg>
            Nuevo Miembro
          </Button>
        ) : (
          <Button size="sm" variant="outline">
            Editar
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {mode === "create" ? "Agregar Nuevo Miembro" : "Editar Miembro"}
            </DialogTitle>
            <DialogDescription>
              Completa la información del miembro del equipo.
            </DialogDescription>
          </DialogHeader>

          {error && (
            <Alert variant="destructive" className="mt-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">
                Nombre Completo <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                placeholder="Juan Pérez"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                disabled={loading}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="email">
                Email <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="juan@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                disabled={loading}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="role">
                  Rol <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="role"
                  placeholder="Frontend Developer"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  disabled={loading}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="position">
                  Posición <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="position"
                  placeholder="Senior Developer"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  disabled={loading}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="phone">Teléfono</Label>
              <Input
                id="phone"
                placeholder="+51 999 888 777"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                disabled={loading}
              />
            </div>

            <div className="grid gap-2">
              <Label>
                Fecha de Nacimiento <span className="text-red-500">*</span>
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                    disabled={loading}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP", { locale: es }) : "Selecciona una fecha"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                    locale={es}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="grid gap-2">
  <Label htmlFor="projectId">Proyecto Asignado</Label>
  <Select
    value={formData.projectId}
    onValueChange={(value) => setFormData({ ...formData, projectId: value })}
    disabled={loading}
  >
    <SelectTrigger>
      <SelectValue placeholder="Selecciona un proyecto" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="none">Sin proyecto</SelectItem>
      {projects.length > 0 ? (
        projects.map((project) => (
          <SelectItem key={project.id} value={project.id}>
            {project.title}
          </SelectItem>
        ))
      ) : (
        <SelectItem value="no-projects" disabled>
          No hay proyectos disponibles
        </SelectItem>
      )}
    </SelectContent>
  </Select>
</div>

            <div className="grid gap-2">
              <Label htmlFor="isActive">Estado</Label>
              <Select
                value={formData.isActive ? "true" : "false"}
                onValueChange={(value) =>
                  setFormData({ ...formData, isActive: value === "true" })
                }
                disabled={loading}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="true">Activo</SelectItem>
                  <SelectItem value="false">Inactivo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Spinner className="mr-2 h-4 w-4" />
                  {mode === "create" ? "Creando..." : "Guardando..."}
                </>
              ) : mode === "create" ? (
                "Crear Miembro"
              ) : (
                "Guardar Cambios"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}