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
import { Task } from "@/lib/types"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { CalendarIcon } from "lucide-react"

interface TaskFormProps {
  task?: Task
  mode?: "create" | "edit"
}

export function TaskForm({ task, mode = "create" }: TaskFormProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [date, setDate] = useState<Date | undefined>(
    task?.deadline ? new Date(task.deadline) : undefined
  )
  const [formData, setFormData] = useState({
    description: task?.description || "",
    projectId: task?.projectId || "",
    status: task?.status || "Pendiente",
    priority: task?.priority || "Media",
    userId: task?.userId || "",
  })

  const addTask = useAppStore((state) => state.addTask)
  const updateTask = useAppStore((state) => state.updateTask)
  const projects = useAppStore((state) => state.projects)
  const teamMembers = useAppStore((state) => state.teamMembers)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!formData.description || !formData.projectId || !formData.userId || !date) {
      setError("Por favor completa todos los campos obligatorios")
      return
    }

    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    if (mode === "create") {
      addTask({
        id: Date.now().toString(),
        description: formData.description,
        projectId: formData.projectId,
        status: formData.status,
        priority: formData.priority,
        userId: formData.userId,
        deadline: format(date, "yyyy-MM-dd"),
      })
    } else if (task) {
      updateTask(task.id, {
        description: formData.description,
        projectId: formData.projectId,
        status: formData.status,
        priority: formData.priority,
        userId: formData.userId,
        deadline: format(date, "yyyy-MM-dd"),
      })
    }

    setLoading(false)
    setFormData({
      description: "",
      projectId: "",
      status: "Pendiente",
      priority: "Media",
      userId: "",
    })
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
            Nueva Tarea
          </Button>
        ) : (
          <Button size="sm" variant="ghost">
            Editar
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {mode === "create" ? "Crear Nueva Tarea" : "Editar Tarea"}
            </DialogTitle>
            <DialogDescription>
              Completa la información de la tarea.
            </DialogDescription>
          </DialogHeader>

          {error && (
            <Alert variant="destructive" className="mt-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="description">
                Descripción <span className="text-red-500">*</span>
              </Label>
              <Input
                id="description"
                placeholder="Implementar funcionalidad..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                disabled={loading}
              />
            </div>

            <div className="grid gap-2">
  <Label htmlFor="projectId">
    Proyecto <span className="text-red-500">*</span>
  </Label>
  <Select
    value={formData.projectId}
    onValueChange={(value) => setFormData({ ...formData, projectId: value })}
    disabled={loading}
  >
    <SelectTrigger>
      <SelectValue placeholder="Selecciona un proyecto" />
    </SelectTrigger>
    <SelectContent>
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
  <Label htmlFor="userId">
    Asignado a <span className="text-red-500">*</span>
  </Label>
  <Select
    value={formData.userId}
    onValueChange={(value) => setFormData({ ...formData, userId: value })}
    disabled={loading}
  >
    <SelectTrigger>
      <SelectValue placeholder="Selecciona un miembro" />
    </SelectTrigger>
    <SelectContent>
      {teamMembers.length > 0 ? (
        teamMembers.map((member) => (
          <SelectItem key={member.userId} value={member.userId}>
            {member.name} - {member.position}
          </SelectItem>
        ))
      ) : (
        <SelectItem value="no-members" disabled>
          No hay miembros disponibles
        </SelectItem>
      )}
    </SelectContent>
  </Select>
</div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="status">Estado</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => setFormData({ ...formData, status: value })}
                  disabled={loading}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pendiente">Pendiente</SelectItem>
                    <SelectItem value="En progreso">En progreso</SelectItem>
                    <SelectItem value="En revisión">En revisión</SelectItem>
                    <SelectItem value="Completado">Completado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="priority">Prioridad</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value) => setFormData({ ...formData, priority: value })}
                  disabled={loading}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Baja">Baja</SelectItem>
                    <SelectItem value="Media">Media</SelectItem>
                    <SelectItem value="Alta">Alta</SelectItem>
                    <SelectItem value="Urgente">Urgente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-2">
              <Label>
                Fecha límite <span className="text-red-500">*</span>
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
                "Crear Tarea"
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