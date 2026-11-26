import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SortProducts = () => {
  const items = [
    { label: "Featured", value: "Featured" },
    { label: "Most relevant", value: "Most relevant" },
    { label: "Best selling", value: "Best selling" },
    { label: "Alphabetically, A-Z", value: "Alphabetically, A-Z" },
    { label: "Alphabetically, Z-A", value: "Alphabetically, Z-A" },
    { label: "Price, low to high", value: "Price, low to high" },
    { label: "Price, high to low", value: "Price, high to low" },
    { label: "Date, old to new", value: "Date, old to new" },
    { label: "Date, new to old", value: "Date, new to old" },
  ];
  return (
    <div>
      <Select items={items}>
        <SelectTrigger className="w-[180px] h-10! rounded cursor-pointer">
          <SelectValue placeholder="Alphabetically, A-Z" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

export default SortProducts;
