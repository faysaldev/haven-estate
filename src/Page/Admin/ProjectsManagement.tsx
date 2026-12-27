"use client";

import { useState } from "react";
import Image from "next/image";
import { Layers, MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { FormModal } from "@/src/components/dashboard/FormModal";
import { ImageField } from "@/src/components/dashboard/ImageField";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { ProjectsSkeleton } from "@/src/components/dashboard/skeletons";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import {
  useDeleteProjectMutation,
  useGetProjectsQuery,
  useSaveProjectMutation,
} from "@/src/redux/features/Admin/Projects/projectsApi";
import type { Project } from "@/src/types/admin.type";
import { apiError } from "@/src/utils/apiError";

const field = "border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue";

export default function ProjectsManagement() {
  const [page, setPage] = useState(1);
  const { currentData, isFetching, refetch } = useGetProjectsQuery({ page, limit: 9 });
  const [deleteProject] = useDeleteProjectMutation();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Project>();
  const projects = currentData?.data ?? [];

  const edit = (project?: Project) => {
    setEditing(project);
    setOpen(true);
  };
  const remove = async (project: Project) => {
    if (!confirm(`Delete ${project.name}?`)) return;
    try {
      await deleteProject(project._id).unwrap();
      if (page > 1 && projects.length === 1) setPage(page - 1);
      toast.success("Project deleted");
    } catch (error) {
      toast.error(apiError(error, "Could not delete this project. Try again."));
    }
  };

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner
        icon={Layers}
        title="Projects"
        description="Group properties into projects and follow their sales"
        count={{ label: "Total Projects", value: currentData?.pagination.totalItems }} loading={isFetching}
      />
      <div className="flex justify-end">
        <Button className="rounded-xl px-6 py-3 h-auto" onClick={() => edit()}>
          <Plus className="w-5 h-5" /> Add Project
        </Button>
      </div>

      {!currentData ? (
        <PageState loading={isFetching} skeleton={<ProjectsSkeleton />} message="Projects could not be loaded." onRetry={refetch} />
      ) : !projects.length ? (
        <div className="flex flex-col items-center bg-white rounded-2xl border border-haven-navy/10 py-16 px-6 text-center">
          <div className="bg-haven-mist p-6 rounded-full mb-4">
            <Layers className="w-12 h-12 text-haven-muted" />
          </div>
          <h2 className="text-xl font-semibold text-haven-navy mb-2">No projects yet</h2>
          <p className="text-haven-muted max-w-md">
            Add a project, then choose it when you add or edit a property to make that property one of its units.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} onEdit={edit} onDelete={remove} />
          ))}
        </div>
      )}
      <PageControls page={page} totalPages={currentData?.pagination.totalPages ?? 0} onChange={setPage} />

      <ProjectForm open={open} project={editing} onClose={() => setOpen(false)} />
    </div>
  );
}

function ProjectCard({ project, onEdit, onDelete }: {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
}) {
  const { units, totalUnits } = project;
  const closed = units.sold + units.rented;
  const soldOut = closed >= totalUnits;
  const percent = Math.min(100, Math.round((closed / totalUnits) * 100));
  return (
    <article className="flex flex-col overflow-hidden bg-white rounded-2xl border border-haven-navy/10 transition-shadow hover:shadow-md">
      <div className="relative grid h-44 place-items-center bg-haven-mist">
        {project.image ? (
          <Image src={project.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
        ) : (
          <Layers className="w-10 h-10 text-haven-muted" />
        )}
        {soldOut && (
          <span className="absolute left-4 top-4 rounded-full bg-haven-navy px-3 py-1 text-sm text-white">
            {units.sold ? "Sold out" : "Fully rented"}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 wrap-anywhere">
            <h2 className="text-xl font-bold text-haven-navy">{project.name}</h2>
            <p className="flex items-center gap-1 text-sm text-haven-muted">
              <MapPin className="w-4 h-4 shrink-0" /> {project.location}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" aria-label={"Edit " + project.name} onClick={() => onEdit(project)}>
              <Pencil />
            </Button>
            <Button variant="outline" size="sm" aria-label={"Delete " + project.name} onClick={() => onDelete(project)}>
              <Trash2 />
            </Button>
          </div>
        </div>
        <div className="mt-auto">
          <div className="mb-2 flex justify-between text-sm text-haven-navy">
            <span>{closed} of {totalUnits} units sold or rented</span>
            <span>{percent}%</span>
          </div>
          <div
            role="progressbar"
            aria-label={project.name + " sales"}
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-2 overflow-hidden rounded-full bg-haven-mist"
          >
            <div className="h-full rounded-full bg-haven-action" style={{ width: percent + "%" }} />
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-sm text-haven-muted">
            {[
              ["Available", units.available],
              ["Reserved", units.reserved],
              ["Not listed", Math.max(0, totalUnits - units.listed)],
            ].map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse rounded-xl bg-haven-mist px-1 py-2">
                <dt>{label}</dt>
                <dd className="text-lg font-bold text-haven-navy">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}

function ProjectForm({ open, project, onClose }: { open: boolean; project?: Project; onClose: () => void }) {
  const [save, { isLoading }] = useSaveProjectMutation();
  const [image, setImage] = useState<File>();
  const close = () => {
    setImage(undefined);
    onClose();
  };
  const submit = async (data: FormData) => {
    if (image) data.set("image", image);
    try {
      await save({ id: project?._id, data }).unwrap();
      toast.success(project ? "Project updated" : "Project added");
      close();
    } catch (error) {
      toast.error(apiError(error, "Could not save this project. Try again."));
    }
  };
  return (
    <FormModal
      wide icon={Layers} title={project ? "Edit Project" : "Add New Project"} text="A project groups the properties that belong to it"
      button={project ? "Save Changes" : "Add Project"} busy={isLoading} open={open} onSubmit={submit} onClose={close}
    >
      <div className="space-y-2">
        <Label htmlFor="project-name" className="text-haven-navy">Name *</Label>
        <Input
          id="project-name" name="name" defaultValue={project?.name} maxLength={120} required className={field}
          placeholder="For example, Lake View Residency"
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-[2fr_1fr]">
        <div className="space-y-2">
          <Label htmlFor="project-location" className="text-haven-navy">Location *</Label>
          <Input
            id="project-location" name="location" defaultValue={project?.location} maxLength={200} required className={field}
            placeholder="For example, Gulshan, Dhaka"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="project-units" className="text-haven-navy">Total units *</Label>
          <Input
            id="project-units" name="totalUnits" type="number" min={1} max={10000} step={1}
            defaultValue={project?.totalUnits} required className={field}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="project-description" className="text-haven-navy">Description</Label>
        <Textarea
          id="project-description" name="description" defaultValue={project?.description} maxLength={5000} className={field + " min-h-24"}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="project-image" className="text-haven-navy">Cover image</Label>
        <ImageField id="project-image" saved={project?.image} disabled={isLoading} onChange={setImage} />
      </div>
    </FormModal>
  );
}
