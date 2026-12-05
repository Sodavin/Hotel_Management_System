import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import * as React from "react";
import { toggleVariants } from "@/components/ui/toggle";
import { cn } from "@/lib/utils";
const ToggleGroupContext = React.createContext({
    size: "default",
    variant: "default",
});
function ToggleGroup({ className = undefined, variant = undefined, size = undefined, type = /** @type {'single' | 'multiple'} */ ("single"), children = undefined, ...props }) {
    return (<ToggleGroupPrimitive.Root type={type} data-slot="toggle-group" data-variant={variant} data-size={size} className={cn("group/toggle-group flex items-center rounded-md data-[variant=outline]:shadow-xs", className)} {...props}>
      <ToggleGroupContext.Provider value={{ variant, size }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>);
}
function ToggleGroupItem({ className = undefined, children = undefined, variant = undefined, size = undefined, value, ...props }) {
    const context = React.useContext(ToggleGroupContext);
    return (<ToggleGroupPrimitive.Item value={value} data-slot="toggle-group-item" data-variant={context.variant || variant} data-size={context.size || size} className={cn(toggleVariants({
            variant: context.variant || variant,
            size: context.size || size,
        }), "min-w-0 shrink-0 rounded-none shadow-none first:rounded-l-md last:rounded-r-md focus:z-10 focus-visible:z-10 data-[variant=outline]:border-l-0 data-[variant=outline]:first:border-l", className)} {...props}>
      {children}
    </ToggleGroupPrimitive.Item>);
}
export { ToggleGroup, ToggleGroupItem };
