import { Field, FieldLabel } from "~/components/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select"

interface FiltersProps {
  setFilter: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function Filters({ setFilter }:FiltersProps) {
    const items = [
        { label: "A to Z", value: "a to z" },
        { label: "Z to A", value: "z to a" },
        { label: "Less than 10$", value: "less than 10" },
        { label: "Greater than 10$", value: "greater than 10" },
        { label: "Popular", value: "popular" },
        { label: "Not popular", value: "not popular" },
        { label: "Show all", value: "show all" },
    ]
    
    return (
        <>
            <Field className="gap-2 mb-8 w-full max-w-[226px]">
                <FieldLabel className="font-medium text-sm/[1.29] text-label">Filters</FieldLabel>
                <Select items={items} onValueChange={(value) => {setFilter(value)}} defaultValue="a to z">
                    <SelectTrigger className="py-[14px] px-[18px] min-h-12 font-medium leading-[1.25] text-base text-bg-secondary bg-tomato rounded-[14px] [&_svg]:transition-transform [&_svg]:duration-250 [&_svg]:ease-in-out data-[popup-open]:[&_svg]:rotate-180 [&_svg]:scale-115 [&_svg]:text-white">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false} className="mt-1 py-[4px] px-[8px] text-select bg-white ring-0 rounded-[14px] shadow-[0_20px_69px_0_rgba(0,0,0,0.07)] [&_svg]:hidden">
                        <SelectGroup>
                        {items.map((item) => (
                            <SelectItem key={item.value} value={item.value} className="cursor-pointer leading-[1.25] text-base text-main/30 focus:bg-white focus:text-main active:bg-white active:text-main data-[selected]:text-main transition-colors duration-250 ease-in-out">
                            {item.label}
                            </SelectItem>
                        ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </Field>
        </>
    );
}