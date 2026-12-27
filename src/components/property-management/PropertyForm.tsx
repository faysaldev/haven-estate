import { useState, useRef, ChangeEvent, KeyboardEvent } from "react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { availabilityLabels, type Availability, type Property } from "@/src/utils/properties";
import { useGetProjectsQuery } from "@/src/redux/features/Admin/Projects/projectsApi";
import { apiError } from "@/src/utils/apiError";
import {
  useCreatePropertiesMutation,
  useUpdatePropertiesMutation,
} from "@/src/redux/features/Admin/Properties/propertiesApi";
import { useGetAgentsQuery } from "@/src/redux/features/Admin/Generals/generalApi";
import Image from "next/image";
import { XIcon } from "lucide-react";

interface PropertyFormProps {
  property?: Property;
  onSave: (property: Property) => void;
  onCancel: () => void;
}

export const PropertyForm = ({
  property,
  onSave,
  onCancel,
}: PropertyFormProps) => {
  const isEditing = !!property;
  const {
    data: allAgents,
    isLoading: agentsLoading,
    isError: agentsError,
  } = useGetAgentsQuery();
  const originalAgentId = typeof property?.agent === "string" ? property.agent : property?.agent?._id;
  const [selectedAgentId, setSelectedAgentId] = useState(originalAgentId ?? "");
  const [createProperties, { isLoading: creating }] = useCreatePropertiesMutation();
  const [updateProperty, { isLoading: updating }] = useUpdatePropertiesMutation();

  const [title, setTitle] = useState(property?.title || "");
  const [price, setPrice] = useState(property?.price?.toString() || "");
  const [location, setLocation] = useState(property?.location || "");
  const [type, setType] = useState(property?.type || "house");
  const [status, setStatus] = useState(property?.status || "sale");
  const [availability, setAvailability] = useState<Availability>(property?.availability ?? "available");
  const originalProject = property?.project?._id ?? "none";
  const [project, setProject] = useState(originalProject);
  const [unitNumber, setUnitNumber] = useState(property?.unitNumber ?? "");
  const { data: projects } = useGetProjectsQuery({ page: 1, limit: 200 });
  const closed = status === "sale" ? "sold" : "rented";
  const [bedrooms, setBedrooms] = useState(
    property?.bedrooms?.toString() || ""
  );
  const [bathrooms, setBathrooms] = useState(
    property?.bathrooms?.toString() || ""
  );
  const [area, setArea] = useState(property?.area?.toString() || "");
  const [description, setDescription] = useState(property?.description || "");
  const [featureInput, setFeatureInput] = useState("");
  const [features, setFeatures] = useState<string[]>(property?.features || []);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const originalImages = property?.images || (property?.image ? [property.image] : []);
  const [imagePreviews, setImagePreviews] = useState<string[]>(originalImages);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);

      // Calculate total images after adding new ones
      const totalImagesAfterUpload = imagePreviews.length + files.length;

      // Limit to 8 images total
      if (totalImagesAfterUpload > 8) {
        alert(
          `You can upload a maximum of 8 images. You can add up to ${
            8 - imagePreviews.length
          } more image(s).`
        );
        return;
      }

      const newFiles = [...imageFiles, ...files];

      // Update file list
      setImageFiles(newFiles);

      // Create previews
      const newPreviews = [...imagePreviews];
      files.forEach((file) => {
        const previewUrl = URL.createObjectURL(file);
        newPreviews.push(previewUrl);
      });

      setImagePreviews(newPreviews);
    }
  };

  const handleRemoveImage = (index: number) => {
    // Prevent removing the last image if there's only one
    if (imagePreviews.length <= 1) {
      alert("You must have at least 1 image for the property");
      return;
    }

    const newImagePreviews = [...imagePreviews];
    const newImageFiles = [...imageFiles];

    // Remove the preview and file
    newImagePreviews.splice(index, 1);
    // Existing URLs precede local files. Only local previews have a File entry.
    const fileIndex = index - (imagePreviews.length - imageFiles.length);
    if (fileIndex >= 0) newImageFiles.splice(fileIndex, 1);

    setImagePreviews(newImagePreviews);
    setImageFiles(newImageFiles);

    // Release object URLs to free memory
    URL.revokeObjectURL(imagePreviews[index]);
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFeatureKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault(); // Prevent form submission
      if (featureInput.trim() !== "") {
        // Add the feature if it's not already in the list
        if (!features.includes(featureInput.trim())) {
          setFeatures([...features, featureInput.trim()]);
        }
        setFeatureInput(""); // Clear the input
      }
    }
  };

  const removeFeature = (index: number) => {
    const newFeatures = [...features];
    newFeatures.splice(index, 1);
    setFeatures(newFeatures);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate that there's at least 1 image
    if (imagePreviews.length < 1) {
      alert("You must have at least 1 image for the property");
      return;
    }

    if (!allAgents?.some(agent => agent._id === selectedAgentId)) {
      alert("Please select an agent");
      return;
    }

    const data = new FormData();
    const fields = { title, price, location, type, status, bedrooms, bathrooms, area, description, unitNumber };
    for (const key of Object.keys(fields) as (keyof typeof fields)[]) {
      if (!property || fields[key] !== String(property[key] ?? "")) {
        data.append(key, fields[key]);
      }
    }
    if (!property || JSON.stringify(features) !== JSON.stringify(property.features)) {
      data.append("features", JSON.stringify(features));
    }
    if (availability !== (property?.availability ?? "available")) data.append("availability", availability);
    if (project !== originalProject) data.append("project", project === "none" ? "" : project);
    if (selectedAgentId !== originalAgentId) data.append("agent", selectedAgentId);
    if (property && (imageFiles.length || imagePreviews.length !== originalImages.length)) {
      data.append("retainedImages", JSON.stringify(imagePreviews.slice(0, imagePreviews.length - imageFiles.length)));
    }
    for (const file of imageFiles) data.append("image", file);

    try {
      if (property && !data.keys().next().value) {
        onSave(property);
        return;
      }
      const saved = property
        ? await updateProperty({ id: property._id, data }).unwrap()
        : await createProperties(data).unwrap();
      onSave(saved);
    } catch (error) {
      alert(
        apiError(
          error,
          isEditing
            ? "Failed to update property. Please try again."
            : "Failed to create property. Please try again."
        )
      );
    }
  };

  if (agentsLoading) return <div>Loading agents...</div>;
  if (agentsError || !allAgents) return <div>Error loading agents</div>;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-haven-navy">Title *</Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue"
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="text-haven-navy">Price *</Label>
            <Input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue"
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="text-haven-navy">Location *</Label>
            <Input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue"
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="text-haven-navy">Type</Label>
            <Select
              value={type}
              onValueChange={(
                value: "house" | "apartment" | "condo" | "land"
              ) => setType(value)}
            >
              <SelectTrigger className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-haven-navy/20">
                <SelectItem value="house">House</SelectItem>
                <SelectItem value="apartment">Apartment</SelectItem>
                <SelectItem value="condo">Condo</SelectItem>
                <SelectItem value="land">Land</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-haven-navy">Status</Label>
            <Select
              value={status}
              onValueChange={(value: "sale" | "rent") => {
                setStatus(value);
                if (availability === "sold" || availability === "rented")
                  setAvailability(value === "sale" ? "sold" : "rented");
              }}
            >
              <SelectTrigger className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-haven-navy/20">
                <SelectItem value="sale">For Sale</SelectItem>
                <SelectItem value="rent">For Rent</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-haven-navy">Availability</Label>
            <Select value={availability} onValueChange={(value: Availability) => setAvailability(value)}>
              <SelectTrigger aria-label="Availability" className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-haven-navy/20">
                {(["available", "reserved", closed] as Availability[]).map((value) => (
                  <SelectItem key={value} value={value}>{availabilityLabels[value]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-haven-navy">Area (sq ft) *</Label>
            <Input
              type="number"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-haven-navy">Bedrooms</Label>
              <Input
                type="number"
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-haven-navy">Bathrooms</Label>
              <Input
                type="number"
                value={bathrooms}
                onChange={(e) => setBathrooms(e.target.value)}
                className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-haven-navy">Property Images (Max 8) *</Label>
            <div
              className="border-2 border-dashed border-haven-navy/30 rounded-lg p-6 text-center cursor-pointer bg-haven-mist/30 hover:bg-haven-mist/50 transition-colors"
              onClick={triggerFileInput}
            >
              <p className="text-haven-muted mb-1">Click to upload images</p>
              <p className="text-haven-muted text-sm">
                JPG, PNG (Max 8 files)
              </p>
            </div>
            <Input
              type="file"
              ref={fileInputRef}
              onChange={handleImageChange}
              className="hidden"
              accept="image/jpeg,image/png"
              multiple
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-haven-navy">Project</Label>
            <Select value={project} onValueChange={setProject}>
              <SelectTrigger aria-label="Project" className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-haven-navy/20">
                <SelectItem value="none">Not part of a project</SelectItem>
                {property?.project && !projects?.data.some((item) => item._id === originalProject) && (
                  <SelectItem value={originalProject}>{property.project.name}</SelectItem>
                )}
                {projects?.data.map((item) => (
                  <SelectItem key={item._id} value={item._id}>{item.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="unit-number" className="text-haven-navy">Unit number</Label>
            <Input
              id="unit-number"
              value={unitNumber}
              maxLength={40}
              onChange={(e) => setUnitNumber(e.target.value)}
              placeholder="For example, A-502"
              className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue"
            />
          </div>
      </div>

      {/* Image previews */}
      {imagePreviews.length > 0 && (
        <div className="space-y-4">
          <Label className="text-haven-navy">Selected Images</Label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {imagePreviews.map((preview, index) => (
              <div key={index} className="relative group">
                <Image
                  width={400}
                  height={200}
                  src={
                    preview.startsWith("blob:")
                      ? preview // For new image files
                      : preview.startsWith("http")
                      ? preview // For full URLs
                      : preview // For API image paths
                  }
                  alt={`Preview ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg border border-haven-navy/20"
                />
                <button
                  type="button"
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => handleRemoveImage(index)}
                >
                  <XIcon className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Label className="text-haven-navy">Description *</Label>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue min-h-[100px]"
          required
        />
      </div>

      <div className="space-y-2">
        <Label className="text-haven-navy">
          Features (press Enter to add) *
        </Label>
        <div className="flex flex-wrap gap-2 mb-2 min-h-[40px] p-2 border border-haven-navy/20 rounded-md">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-1 bg-haven-action text-white px-3 py-1 rounded-full text-sm"
            >
              <span>{feature}</span>
              <button
                type="button"
                onClick={() => removeFeature(index)}
                className="text-white hover:text-haven-mist"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <Input
          value={featureInput}
          onChange={(e) => setFeatureInput(e.target.value)}
          onKeyDown={handleFeatureKeyDown}
          placeholder="Type a feature and press Enter..."
          className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-haven-navy">Agent *</Label>
        <Select value={selectedAgentId} onValueChange={setSelectedAgentId}>
          <SelectTrigger className="border-haven-navy/20 focus:border-glass-blue focus:ring-glass-blue">
            <SelectValue placeholder="Select an agent" />
          </SelectTrigger>
          <SelectContent className="bg-white border-haven-navy/20">
            {allAgents.map((agent) => (
              <SelectItem key={agent._id} value={agent._id}>
                {agent.name} - {agent.email?.trim()}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          className="border-haven-action text-haven-navy hover:bg-haven-deep/10"
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={creating || updating}
          className="bg-haven-action text-white hover:bg-haven-deep/90"
        >
          {isEditing ? "Update Property" : "Add Property"}
        </Button>
      </div>
    </form>
  );
};
