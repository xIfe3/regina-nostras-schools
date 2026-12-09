import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ImagePlus, Save, UserRound, X } from "lucide-react";
import api from "../../services/api";
import toast from "react-hot-toast";

const studentSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.email("Invalid email address"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["male", "female"], { message: "Gender is required" }),
  class: z.string().min(1, "Class is required"),
  phone: z.string().optional(),
  // Address fields
  street: z.string().min(1, "Street address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  // Personal info
  nationality: z.string().min(1, "Nationality is required"),
  stateOfOrigin: z.string().min(1, "State of origin is required"),
  localGovernmentArea: z.string().min(1, "Local government area is required"),
  religion: z.string().optional(),
  bloodGroup: z.string().optional(),
  // Parent info
  parentName: z.string().optional(),
  parentPhone: z.string().optional(),
  parentEmail: z.email("Invalid parent email").optional().or(z.literal("")),
  medicalInfo: z.string().optional(),
});

type StudentForm = z.infer<typeof studentSchema>;

const fieldClass =
  "block w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0C4A9F] focus:outline-none focus:ring-2 focus:ring-[#0C4A9F]/20";

const AddStudent: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const classes = [
    "Pre-Nursery",
    "Nursery 1",
    "Nursery 2",
    "Primary 1",
    "Primary 2",
    "Primary 3",
    "Primary 4",
    "Primary 5",
    "Primary 6",
  ];

  const nigerianStates = [
    "Abia",
    "Adamawa",
    "Akwa Ibom",
    "Anambra",
    "Bauchi",
    "Bayelsa",
    "Benue",
    "Borno",
    "Cross River",
    "Delta",
    "Ebonyi",
    "Edo",
    "Ekiti",
    "Enugu",
    "FCT",
    "Gombe",
    "Imo",
    "Jigawa",
    "Kaduna",
    "Kano",
    "Katsina",
    "Kebbi",
    "Kogi",
    "Kwara",
    "Lagos",
    "Nasarawa",
    "Niger",
    "Ogun",
    "Ondo",
    "Osun",
    "Oyo",
    "Plateau",
    "Rivers",
    "Sokoto",
    "Taraba",
    "Yobe",
    "Zamfara",
  ];

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  // Sample LGAs for Enugu State (you can expand this)
  const enuguLGAs = [
    "Aninri",
    "Awgu",
    "Enugu East",
    "Enugu North",
    "Enugu South",
    "Ezeagu",
    "Igbo Etiti",
    "Igbo Eze North",
    "Igbo Eze South",
    "Isi Uzo",
    "Nkanu East",
    "Nkanu West",
    "Nsukka",
    "Oji River",
    "Udenu",
    "Udi",
    "Uzo Uwani",
  ];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StudentForm>({
    resolver: zodResolver(studentSchema),
    mode: "onChange", // This will validate on change
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.currentTarget.value = "";
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        // 5MB limit
        toast.error("Image size should be less than 5MB");
        return;
      }

      setProfileImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setProfileImage(null);
    setImagePreview(null);
  };

  const onSubmit = async (data: StudentForm) => {
    try {
      setLoading(true);

      console.log("Form validation passed!");
      console.log("Form data:", data);

      // Transform the flat form data to match the backend Student model structure
      const transformedData = {
        personalInfo: {
          firstName: data.firstName,
          lastName: data.lastName,
          dateOfBirth: data.dateOfBirth,
          gender: data.gender,
          nationality: data.nationality || "Nigerian",
          stateOfOrigin: data.stateOfOrigin,
          localGovernmentArea: data.localGovernmentArea,
          religion: data.religion || "",
          bloodGroup: data.bloodGroup || "",
        },
        contactInfo: {
          email: data.email,
          phoneNumber: data.phone || "",
          address: {
            street: data.street,
            city: data.city,
            state: data.state,
            country: "Nigeria",
          },
        },
        parentGuardianInfo: {
          guardian: {
            name: data.parentName || "",
            phoneNumber: data.parentPhone || "",
            email: data.parentEmail || "",
            relationship: "Parent/Guardian",
            occupation: "",
          },
        },
        academicInfo: {
          currentClass: data.class,
          status: "active",
          admissionDate: new Date().toISOString(),
        },
        medicalInfo: {
          allergies: data.medicalInfo ? [data.medicalInfo] : [],
          emergencyContact: {
            name: data.parentName || "",
            relationship: "Parent/Guardian",
            phoneNumber: data.parentPhone || "",
          },
        },
      };

      console.log("Transformed data:", transformedData);

      // Create FormData for multipart form submission
      const formData = new FormData();

      // Add the structured data as JSON
      formData.append("studentData", JSON.stringify(transformedData));

      // Add profile image if selected
      if (profileImage) {
        formData.append("profilePicture", profileImage);
        console.log("Profile image added:", profileImage.name);
      }

      // Log what's being sent
      console.log("FormData contents:");
      for (let [key, value] of formData.entries()) {
        console.log(
          key,
          typeof value === "string" ? value : `File: ${(value as File).name}`
        );
      }

      const response = await api.post("/admin/students", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Student created successfully:", response.data);
      toast.success("Student added successfully!");

      // Tell the admin what happened with the parent portal login
      const parentAccount = response.data?.data?.parentAccount;
      if (parentAccount) {
        if (parentAccount.emailSent === false && parentAccount.temporaryPassword) {
          toast(
            `${parentAccount.message}\nParent login: ${parentAccount.email} / ${parentAccount.temporaryPassword}`,
            { icon: "⚠️", duration: 20000 }
          );
        } else if (
          parentAccount.status === "created" ||
          parentAccount.status === "linked"
        ) {
          toast.success(parentAccount.message, { duration: 6000 });
        } else if (parentAccount.status === "email_in_use") {
          toast.error(parentAccount.message, { duration: 8000 });
        }
      }

      navigate("/admin/students");
    } catch (error: any) {
      console.error("Error adding student:", error);
      console.error("Error response:", error.response?.data);
      toast.error(error.response?.data?.message || "Failed to add student");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate("/admin/students")}
            className="flex items-center text-sm font-medium text-[#0C4A9F] transition-colors hover:text-[#0A2F66]"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Students
          </button>
        </div>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Add New Student
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Fill in the information below to add a new student to the system.
        </p>
      </div>

      <div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-9">
          {/* Profile Picture */}
          <section className="border-b border-slate-200 pb-8">
            <div className="mb-5">
              <h2 className="text-base font-semibold text-slate-900">
                Student photo
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Add a clear, square portrait if available. This is optional.
              </p>
            </div>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Student profile preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2 text-slate-400">
                    <UserRound className="h-8 w-8" />
                    <span className="text-xs font-medium">No photo</span>
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-within:outline-none focus-within:ring-2 focus-within:ring-[#0C4A9F]/30">
                    <ImagePlus className="h-4 w-4" />
                    {imagePreview ? "Replace photo" : "Choose photo"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="sr-only"
                    />
                  </label>
                  {imagePreview && (
                    <button
                      type="button"
                      onClick={removeImage}
                      className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C4A9F]/30"
                    >
                      <X className="h-4 w-4" />
                      Remove
                    </button>
                  )}
                </div>
                <p className="mt-2 text-sm text-slate-500">
                  Image file, maximum 5 MB. A square photo works best.
                </p>
              </div>
            </div>
          </section>

          {/* Basic Information */}
          <section className="space-y-6 border-b border-slate-200 pb-8">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Basic information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Student identity, school placement, and home address.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  {...register("firstName")}
                  className={fieldClass}
                  placeholder="Enter first name"
                />
                {errors.firstName && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  {...register("lastName")}
                  className={fieldClass}
                  placeholder="Enter last name"
                />
                {errors.lastName && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.lastName.message}
                  </p>
                )}
              </div>

              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  {...register("email")}
                  className={fieldClass}
                  placeholder="student@example.com"
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  {...register("phone")}
                  className={fieldClass}
                  placeholder="+234 xxx xxx xxxx"
                />
                {errors.phone && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Date of Birth *
                </label>
                <input
                  type="date"
                  {...register("dateOfBirth")}
                  className={fieldClass}
                />
                {errors.dateOfBirth && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.dateOfBirth.message}
                  </p>
                )}
              </div>

              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Class *
                </label>
                <select
                  {...register("class")}
                  className={fieldClass}
                >
                  <option value="" className="text-gray-500">
                    Select a class
                  </option>
                  {classes.map((cls) => (
                    <option key={cls} value={cls} className="text-gray-900">
                      {cls}
                    </option>
                  ))}
                </select>
                {errors.class && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.class.message}
                  </p>
                )}
              </div>
              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Gender *
                </label>
                <select
                  {...register("gender")}
                  className={fieldClass}
                >
                  <option value="" className="text-gray-500">
                    Select gender
                  </option>
                  <option value="male" className="text-gray-900">
                    Male
                  </option>
                  <option value="female" className="text-gray-900">
                    Female
                  </option>
                </select>
                {errors.gender && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.gender.message}
                  </p>
                )}
              </div>

              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Blood Group
                </label>
                <select
                  {...register("bloodGroup")}
                  className={fieldClass}
                >
                  <option value="" className="text-gray-500">
                    Select blood group
                  </option>
                  {bloodGroups.map((bg) => (
                    <option key={bg} value={bg} className="text-gray-900">
                      {bg}
                    </option>
                  ))}
                </select>
                {errors.bloodGroup && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.bloodGroup.message}
                  </p>
                )}
              </div>

              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  State of Origin *
                </label>
                <select
                  {...register("stateOfOrigin")}
                  className={fieldClass}
                >
                  <option value="" className="text-gray-500">
                    Select state of origin
                  </option>
                  {nigerianStates.map((state) => (
                    <option key={state} value={state} className="text-gray-900">
                      {state}
                    </option>
                  ))}
                </select>
                {errors.stateOfOrigin && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.stateOfOrigin.message}
                  </p>
                )}
              </div>

              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Local Government Area *
                </label>
                <select
                  {...register("localGovernmentArea")}
                  className={fieldClass}
                >
                  <option value="" className="text-gray-500">
                    Select LGA
                  </option>
                  {enuguLGAs.map((lga) => (
                    <option key={lga} value={lga} className="text-gray-900">
                      {lga}
                    </option>
                  ))}
                </select>
                {errors.localGovernmentArea && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.localGovernmentArea.message}
                  </p>
                )}
              </div>

              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Religion
                </label>
                <input
                  type="text"
                  {...register("religion")}
                  className={fieldClass}
                  placeholder="Enter religion"
                />
                {errors.religion && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.religion.message}
                  </p>
                )}
              </div>

              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nationality *
                </label>
                <input
                  type="text"
                  {...register("nationality")}
                  defaultValue="Nigerian"
                  className={fieldClass}
                  placeholder="Enter nationality"
                />
                {errors.nationality && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.nationality.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-6 border-t border-slate-200 pt-6">
              <h3 className="text-sm font-semibold text-slate-800">
                Address information
              </h3>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    {...register("street")}
                    className={fieldClass}
                    placeholder="Enter street address"
                  />
                  {errors.street && (
                    <p className="mt-2 text-sm text-red-600 font-medium">
                      {errors.street.message}
                    </p>
                  )}
                </div>

                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    {...register("city")}
                    className={fieldClass}
                    placeholder="Enter city"
                  />
                  {errors.city && (
                    <p className="mt-2 text-sm text-red-600 font-medium">
                      {errors.city.message}
                    </p>
                  )}
                </div>

                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    State *
                  </label>
                  <select
                    {...register("state")}
                    className={fieldClass}
                  >
                    <option value="" className="text-gray-500">
                      Select state
                    </option>
                    {nigerianStates.map((state) => (
                      <option
                        key={state}
                        value={state}
                        className="text-gray-900"
                      >
                        {state}
                      </option>
                    ))}
                  </select>
                  {errors.state && (
                    <p className="mt-2 text-sm text-red-600 font-medium">
                      {errors.state.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Parent/Guardian Information */}
          <section className="space-y-6 border-b border-slate-200 pb-8">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Parent/guardian information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Add a contact email to give a parent access to the family portal.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Parent/Guardian Name
                </label>
                <input
                  type="text"
                  {...register("parentName")}
                  className={fieldClass}
                  placeholder="Enter parent/guardian name"
                />
                {errors.parentName && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.parentName.message}
                  </p>
                )}
              </div>

              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Parent Phone Number
                </label>
                <input
                  type="tel"
                  {...register("parentPhone")}
                  className={fieldClass}
                  placeholder="+234 xxx xxx xxxx"
                />
                {errors.parentPhone && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.parentPhone.message}
                  </p>
                )}
              </div>

              <div className="group sm:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Parent Email Address
                </label>
                <input
                  type="email"
                  {...register("parentEmail")}
                  className={fieldClass}
                  placeholder="parent@example.com"
                />
                {errors.parentEmail && (
                  <p className="mt-2 text-sm text-red-600 font-medium">
                    {errors.parentEmail.message}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Medical Information */}
          <section className="space-y-5 border-b border-slate-200 pb-8">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Additional information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Share medical details the school should know.
              </p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Medical Information & Allergies
              </label>
              <textarea
                {...register("medicalInfo")}
                rows={4}
                className={`${fieldClass} min-h-28 resize-y`}
                placeholder="Any medical conditions, allergies, or special needs the school should be aware of..."
              />
              {errors.medicalInfo && (
                <p className="mt-2 text-sm text-red-600 font-medium">
                  {errors.medicalInfo.message}
                </p>
              )}
            </div>
          </section>

          {/* Submit Buttons */}
          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => navigate("/admin/students")}
              className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C4A9F]/30"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-md bg-[#0C4A9F] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A2F66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C4A9F]/40 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <div className="mr-3 h-5 w-5 animate-spin rounded-full border-b-2 border-white"></div>
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              {loading ? "Adding Student..." : "Add Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudent;
