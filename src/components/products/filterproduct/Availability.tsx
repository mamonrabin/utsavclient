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

const Availability = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="md:text-sm  text-[12px] text-gray-600 cursor-pointer font-medium md:px-4 px-2 py-2 border rounded">
        Availability
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-64 border-[#3B1118]/15 bg-[#FBF8F2] p-4 text-[#3B1118] shadow-lg rounded"
      >
        {/* <DropdownMenuLabel className="mb-3 font-serif text-lg font-normal">
          Availability
        </DropdownMenuLabel> */}

        <div className="space-y-4">
          <label className="flex cursor-pointer items-center gap-3 text-sm">
            <input
              type="checkbox"
              name="filter.v.availability"
              value="1"
              className="h-4 w-4 accent-[#3B1118]"
            />
            <span className="flex-1">In stock</span>
            <small className="text-xs text-[#9B756B]">12</small>
          </label>

          <label className="flex cursor-pointer items-center gap-3 text-sm">
            <input
              type="checkbox"
              name="filter.v.availability"
              value="0"
              className="h-4 w-4 accent-[#3B1118]"
            />
            <span className="flex-1">Out of stock</span>
            <small className="text-xs text-[#9B756B]">1</small>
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

export default Availability;
