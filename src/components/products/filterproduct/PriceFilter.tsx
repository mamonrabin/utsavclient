import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const PriceFilter = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="md:text-sm text-[12px] text-gray-600 cursor-pointer font-medium md:px-4 px-2 py-2 border rounded">
        Price
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-72 border-[#3B1118]/15 bg-[#FBF8F2] p-4 text-[#3B1118] shadow-lg"
      >
      

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-2 text-[10px] font-medium uppercase tracking-[0.15em] text-[#80675D]">
            From
            <div className="flex items-center border border-[#3B1118]/20 bg-transparent px-3 focus-within:border-[#3B1118]">
              <span className="text-xs text-[#9B756B]">৳</span>
              <input
                type="number"
                name="filter.v.price.gte"
                placeholder="0"
                min="0"
                step="0.01"
                className="w-full bg-transparent px-2 py-3 text-xs text-[#3B1118] outline-none placeholder:text-[#B29C91]"
              />
            </div>
          </label>

          <label className="flex flex-col gap-2 text-[10px] font-medium uppercase tracking-[0.15em] text-[#80675D]">
            To
            <div className="flex items-center border border-[#3B1118]/20 bg-transparent px-3 focus-within:border-[#3B1118]">
              <span className="text-xs text-[#9B756B]">৳</span>
              <input
                type="number"
                name="filter.v.price.lte"
                placeholder="6990"
                min="0"
                step="0.01"
                className="w-full bg-transparent px-2 py-3 text-xs text-[#3B1118] outline-none placeholder:text-[#B29C91]"
              />
            </div>
          </label>
        </div>

        <div className="mt-5 border-t border-[#3B1118]/10 pt-4">
          <button
            type="button"
            className="w-full bg-[#3B1118] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F8F2E8] transition hover:bg-[#63303A]"
          >
            Apply
          </button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default PriceFilter;
