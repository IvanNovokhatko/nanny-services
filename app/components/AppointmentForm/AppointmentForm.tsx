import type { Nanny } from "~/types/nanny";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { toast } from 'sonner';
import { Button } from "~/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "~/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "~/components/ui/select";
import { Clock } from "lucide-react";
import { Field, FieldError, FieldGroup } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { Textarea } from "~/components/ui/textarea";
import { Label } from "~/components/ui/label";

const phoneRegex = /^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/;

const formSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters.")
    .max(16, "Namme must be at most 16 characters."),
  phone: z
    .string()
    .min(9, "Phone number is too short.")
    .max(13, "Phone number is too long.")
    .regex(phoneRegex, "Invalid phone number format."),
  address: z
    .string()
    .trim()
    .min(1, "Address is required.")
    .max(60, "Address must be at most 60 characters."),
  age: z
    .string()
    .min(1, "Child's age is required.")
    .regex(/^\d+$/, "Child's age must be a whole number.")
    .transform(Number)
    .pipe(
      z.number()
        .int("Child's age must be a whole number.")
        .min(0, "Child's age must be at least 0.")
        .max(13, "Child's age must be at most 13.")
    ),
  meetingTime: z.string().time({ message: "Please select a valid time." }),
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  comment: z
    .string()
    .trim()
    .min(6, "Comment must be at least 6 characters.")
    .max(300, "Comment is too long."),
})

interface AppointmentFormProps {
  nanny: Nanny;
};

const TIME_SLOTS = [
  { value: "09:00", label: "09 : 00" },
  { value: "09:30", label: "09 : 30" },
  { value: "10:00", label: "10 : 00" },
  { value: "10:30", label: "10 : 30" },
];

export default function AppointmentForm({ nanny }: AppointmentFormProps) {

  const form = useForm<z.input<typeof formSchema>, unknown, z.output<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      phone: "+380",
      address: "",
      age: "",
      meetingTime: "",
      email: "",
      comment: "",
    },
  })

  function onSubmit(data: z.output<typeof formSchema>) {
    toast.success("You succesfully submitted the data!");
    console.log(data);
    form.reset();
  }

  return (
    <>
        <Dialog onOpenChange={(nextOpen) => {
            if (!nextOpen) {
                form.reset();
            }
        }}>
          <DialogTrigger render={<Button variant="default" className="flex justify-center items-center mt-12 w-full max-w-[215px] h-12 text-bg-secondary leading-[1.25] bg-tomato border border-transparent rounded-[30px] hover:bg-bg-secondary hover:text-tomato hover:border-tomato focus:bg-bg-secondary focus:text-tomato focus:border-tomato active:bg-bg-secondary active:text-tomato active:border-tomato transition-colors duration-250 ease-in-out rounded-[30px]">Make an appointment</Button>} />
          <DialogContent className="w-150 sm:max-w-none max-h-[90vh] overflow-y-auto no-scrollbar max-mobile:w-[calc(100%-2rem)] max-mobile:gap-6 max-mobile:rounded-[24px] max-mobile:p-6">
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-10 max-mobile:gap-6">
            <DialogHeader>
              <DialogTitle className="max-mobile:text-[28px]/[1.2]">Make an appointment with a babysitter</DialogTitle>
              <DialogDescription className="w-full max-w-[472px] max-mobile:text-sm">
                Arranging a meeting with a caregiver for your child is the first step to creating a safe and comfortable environment. Fill out the form below so we can match you with the perfect care partner.
              </DialogDescription>
            </DialogHeader>
            <div className="flex gap-[14px] items-center">
              <img src={nanny.avatar_url} alt={nanny.name} width={44} height={44} className="rounded-[15px] bg-[#e0e0e0] h-11 w-11" />

              <div className="flex flex-col gap-1">
                <p className="font-medium text-xs/[1.33] text-label">Your nanny</p>
                <h3 className="font-medium leading-[1.5]">{nanny.name}</h3>
              </div>
            </div>
            <FieldGroup>
              
              <div className="flex gap-2 max-mobile:flex-col">
                <Controller
                  name="address"
                  control={form.control}
                  render={({ field, fieldState }) => (
                   <Field data-invalid={fieldState.invalid}>
                    <Label htmlFor="address" className="sr-only">Address</Label>
                      <Input {...field} id="address" name="address" defaultValue="" aria-invalid={fieldState.invalid} placeholder="Address" className="max-w-[232px] max-mobile:max-w-none" />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                
                <Controller
                  name="phone"
                  control={form.control}
                  render={({ field, fieldState }) => (
                   <Field data-invalid={fieldState.invalid}>
                    <Label htmlFor="phone" className="sr-only">Phone</Label>
                      <Input {...field} type="tel" id="phone" name="phone" defaultValue="+380" aria-invalid={fieldState.invalid} autoComplete="tel" className="max-w-[232px] max-mobile:max-w-none" />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                
              </div>
              
              <div className="flex gap-2 max-mobile:flex-col">
                <Controller
                  name="age"
                  control={form.control}
                  render={({ field, fieldState }) => (
                   <Field data-invalid={fieldState.invalid}>
                    <Label htmlFor="age" className="sr-only">Child's age</Label>
                      <Input {...field} type="number" min={0} max={13} step={1} id="age" name="age" aria-invalid={fieldState.invalid} placeholder="Child's age" className="max-w-[232px] py-4 max-mobile:max-w-none" />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <Controller
                  name="meetingTime"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <Label htmlFor="meetingTime" className="sr-only">Meeting time</Label>
                      <Select name={field.name} value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger id="meetingTime" aria-invalid={fieldState.invalid} className="w-full max-w-[232px] data-[size=default]:h-[52px] px-[18px] rounded-[12px] border border-main/10 bg-transparent text-base text-main shadow-none outline-none hover:border-main focus:border-main focus:outline-none focus:ring-0 focus:border-main/10 focus-visible:outline-none active:border-main [&>svg:last-child]:hidden max-mobile:max-w-none">
                          <SelectValue placeholder="00:00" />
                          <Clock className="w-5 h-5 size-5 text-main shrink-0" />
                        </SelectTrigger>

                        <SelectContent
                          alignItemWithTrigger={false}
                          align="end"
                          side="bottom"
                          sideOffset={8}
                          collisionAvoidance={{
                            side: "none",
                            align: "shift",
                            fallbackAxisSide: "none",
                          }}
                          className="w-[151px] h-[180px] rounded-[12px] bg-white px-4 pt-4 pb-3 shadow-[0_20px_69px_0_rgba(0,0,0,0.07)] border-none no-scrollbar"
                        >
                          <SelectGroup className="p-0">
                            <SelectLabel className="px-0 pt-0 pb-3 text-base/[1.5] font-medium text-main">
                              Meeting time
                            </SelectLabel>

                            <div className="space-y-1">
                              {TIME_SLOTS.map((slot) => {
                                const [hour, minute] = slot.value.split(":");

                                return (
                                  <SelectItem
                                    key={slot.value}
                                    value={slot.value}
                                    className="justify-center px-0 py-0 text-center text-base font-medium text-main/30 hover:text-main focus:bg-transparent focus:text-main active:text-main data-[state=checked]:text-main data-checked:text-main cursor-pointer transition-colors duration-250 ease-in-out"
                                  >
                                    <span className="flex w-full justify-center gap-4">
                                      <span>{hour}</span>
                                      <span>:</span>
                                      <span>{minute}</span>
                                    </span>
                                  </SelectItem>
                                );
                              })}
                            </div>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                
              </div>

              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Label htmlFor="email" className="sr-only">Email</Label>
                    <Input {...field} type="email" id="email" name="email" defaultValue="" aria-invalid={fieldState.invalid} placeholder="Email" />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                     )}
                  </Field>
                )}
              />
              
                          
                <Controller
                    name="name"
                    control={form.control}
                    render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <Label htmlFor="name" className="sr-only">Father's or mother's name</Label>
                        <Input {...field} id="name" name="name" defaultValue="" aria-invalid={fieldState.invalid} placeholder="Father's or mother's name" />
                        {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                    )}
                />

              <Controller
                name="comment"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Label htmlFor="comment" className="sr-only">Comment</Label>
                    <Textarea {...field} id="comment" aria-invalid={fieldState.invalid} placeholder="Comment" className="h-[116px]" />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              
            </FieldGroup>
            <Button type="submit" className="flex w-full justify-center items-center h-12 text-bg-secondary leading-[1.25] bg-tomato border border-transparent rounded-[30px] hover:bg-bg-secondary hover:text-tomato hover:border-tomato focus:bg-bg-secondary focus:text-tomato focus:border-tomato active:bg-bg-secondary active:text-tomato active:border-tomato transition-colors duration-250 ease-in-out">Send</Button>
            </form>
          </DialogContent>
      </Dialog>
    </>
  );
}