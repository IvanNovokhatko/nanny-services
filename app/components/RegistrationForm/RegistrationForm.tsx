import { useState } from "react";
import { useLocation } from "react-router";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import * as yup from "yup";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "~/components/ui/dialog";
import { Field, FieldError, FieldGroup } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { registerUser } from "~/lib/api";

const formSchema = yup.object({
  name: yup.string().trim().required("Name is required.").min(2, "Name must be at least 2 characters.").max(16, "Name must be at most 16 characters."),
  email: yup.string().trim().required("Email is required.").email("Enter a valid email address."),
  password: yup.string().required("Password is required.").min(6, "Password must be at least 6 characters.").max(20, "Password must be at most 20 characters."),
});

export default function RegistrationForm() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const form = useForm<yup.InferType<typeof formSchema>>({
    resolver: yupResolver(formSchema),
    mode: "onChange",
    defaultValues: { name: "", email: "", password: "" },
  });

  async function onSubmit(data: yup.InferType<typeof formSchema>) {
    try {
      await registerUser(data.email, data.password, data.name);
      toast.success(`Welcome, ${data.name}! Your account has been created.`);
      form.reset();
      setOpen(false);
    } catch {
      toast.error("Unable to create your account. Please try again.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => {
      setOpen(nextOpen);
      if (!nextOpen) {
        form.reset();
        setShowPassword(false);
      }
    }}>
      <DialogTrigger render={<Button variant="default" className={`h-12 w-full max-w-[171px] rounded-[30px] ${pathname === "/" ? "border-0 max-laptop:border max-laptop:border-bg-secondary/40" : "border border-bg-secondary/40"} bg-tomato px-8 py-[14px] leading-[1.25] tracking-tight text-bg-secondary hover:bg-bg-secondary hover:text-tomato focus:bg-bg-secondary focus:text-tomato active:bg-bg-secondary active:text-tomato`}>Registration</Button>} />
      <DialogContent className="w-[566px] sm:max-w-none max-h-[90vh] overflow-y-auto no-scrollbar max-mobile:w-[calc(100%-2rem)] max-mobile:gap-6 max-mobile:rounded-[24px] max-mobile:p-6">
        <DialogHeader>
          <DialogTitle className="max-mobile:text-[28px]/[1.2]">Registration</DialogTitle>
          <DialogDescription className="max-mobile:text-sm">Thank you for your interest in our platform! In order to register, we need some information. Please provide us with the following information.</DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-10 max-mobile:gap-6">
          <FieldGroup>
            <Controller name="name" control={form.control} render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Label htmlFor="registration-name" className="sr-only">Name</Label>
                <Input {...field} id="registration-name" autoComplete="name" aria-invalid={fieldState.invalid} placeholder="Name" />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )} />
            <Controller name="email" control={form.control} render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Label htmlFor="registration-email" className="sr-only">Email</Label>
                <Input {...field} type="email" id="registration-email" autoComplete="email" aria-invalid={fieldState.invalid} placeholder="Email" />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )} />
            <Controller name="password" control={form.control} render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Label htmlFor="registration-password" className="sr-only">Password</Label>
                <div className="relative w-full">
                  <Input {...field} type={showPassword ? "text" : "password"} id="registration-password" autoComplete="new-password" aria-invalid={fieldState.invalid} placeholder="Password" className="pr-12" />
                  <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-[18px] top-1/2 -translate-y-1/2 text-main hover:opacity-70 focus:opacity-70 active:opacity-70">
                    {showPassword ? <Eye className="size-5" /> : <EyeOff className="size-5" />}
                  </button>
                </div>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )} />
          </FieldGroup>
          <Button type="submit" disabled={form.formState.isSubmitting} className="flex h-12 w-full items-center justify-center rounded-[30px] border border-transparent bg-tomato leading-[1.25] text-bg-secondary hover:border-tomato hover:bg-bg-secondary hover:text-tomato focus:border-tomato focus:bg-bg-secondary focus:text-tomato active:border-tomato active:bg-bg-secondary active:text-tomato">
            {form.formState.isSubmitting ? "Signing Up..." : "Sign Up"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
