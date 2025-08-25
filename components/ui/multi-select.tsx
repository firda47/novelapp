// src/components/multi-select.tsx

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import {
  CheckIcon,
  XCircle,
  ChevronDown,
  XIcon,
  WandSparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

/**
 * Variants for the multi-select component to handle different styles.
 * Uses class-variance-authority (cva) to define different styles based on "variant" prop.
 */
const multiSelectVariants = cva(
  "m-1 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300",
  {
    variants: {
      variant: {
        default:
          "border-foreground/10 text-foreground bg-card hover:bg-card/80",
        secondary:
          "border-foreground/10 bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        inverted: "inverted",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

/**
 * Props for MultiSelect component
 */
type GroupingField<T> = keyof T | ((item: T) => string);

interface MultiSelectProps<T extends Record<string, any>>
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof multiSelectVariants> {
  /**
   * The data array to be displayed in the multi-select component.
   */
  data: T[];
  /**
   * Function to get the label for an item.
   */
  getLabel: (item: T) => string;
  /**
   * Function to get the value for an item.
   */
  getValue: (item: T) => string;
  /**
   * Optional function to get an icon for an item.
   */
  getIcon?: (
    item: T
  ) => React.ComponentType<{ className?: string }> | undefined;
  /**
   * Field or function to use for grouping items.
   */
  groupBy?: GroupingField<T> | GroupingField<T>[];
  /**
   * Callback function triggered when the selected values change.
   */
  onValueChange: (value: string[]) => void;
  /**
   * The default selected values when the component mounts.
   */
  defaultValue?: string[];
  /**
   * Placeholder text when no values are selected.
   */
  placeholder?: string;
  /**
   * Animation duration in seconds.
   */
  animation?: number;
  /**
   * Maximum number of items to display before summarizing.
   */
  maxCount?: number;
  /**
   * Whether the popover should be modal.
   */
  modalPopover?: boolean;
  /**
   * Whether to render as child.
   */
  asChild?: boolean;
  /**
   * Additional class names.
   */
  className?: string;
  groupAliases?: Record<string, string>;
  /**
   * Maximum number of items that can be selected. If null, selection is unlimited.
   */
  maxSelected?: number | null;
}

export const MultiSelect = React.forwardRef(
  <T extends Record<string, any>>(
    {
      data,
      getLabel,
      getValue,
      getIcon,
      groupBy,
      onValueChange,
      variant,
      defaultValue = [],
      placeholder = "Select options",
      animation = 0,
      maxCount = 3,
      modalPopover = false,
      asChild = false,
      className,
      groupAliases,
      maxSelected,
      ...props
    }: MultiSelectProps<T>,
    ref: React.Ref<HTMLButtonElement>
  ) => {
    const [selectedValues, setSelectedValues] =
      React.useState<string[]>(defaultValue);
    const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);
    const [isAnimating, setIsAnimating] = React.useState(false);

    // Transform data into options format
    const options = React.useMemo(() => {
      return data.map((item) => ({
        label: getLabel(item),
        value: getValue(item),
        icon: getIcon?.(item),
        originalItem: item, // Keep reference to original item for grouping
      }));
    }, [data, getLabel, getValue, getIcon]);

    // Group options if groupBy is specified
    const groupedOptions = React.useMemo(() => {
      if (!groupBy) return null;

      const groups: Record<string, typeof options> = {};

      const getGroupKey = (item: T): string => {
        if (Array.isArray(groupBy)) {
          return groupBy
            .map((field, index) => {
              const value =
                typeof field === "function" ? field(item) : item[field];
              // Apply alias for country_code (first field in groupBy)
              if (index === 0 && groupAliases && groupAliases[value]) {
                return groupAliases[value];
              }
              return value;
            })
            .join(" - ");
        }

        const value =
          typeof groupBy === "function" ? groupBy(item) : item[groupBy];
        return groupAliases && groupAliases[value]
          ? groupAliases[value]
          : value;
      };

      options.forEach((option) => {
        const groupKey = getGroupKey(option.originalItem);
        if (!groups[groupKey]) {
          groups[groupKey] = [];
        }
        groups[groupKey].push(option);
      });

      return groups;
    }, [options, groupBy, groupAliases]);
    const handleInputKeyDown = (
      event: React.KeyboardEvent<HTMLInputElement>
    ) => {
      if (event.key === "Enter") {
        setIsPopoverOpen(true);
      } else if (event.key === "Backspace" && !event.currentTarget.value) {
        const newSelectedValues = [...selectedValues];
        newSelectedValues.pop();
        setSelectedValues(newSelectedValues);
        onValueChange(newSelectedValues);
      }
    };

    // const toggleOption = (option: string) => {
    //   const newSelectedValues = selectedValues.includes(option)
    //     ? selectedValues.filter((value) => value !== option)
    //     : [...selectedValues, option];
    //   setSelectedValues(newSelectedValues);
    //   onValueChange(newSelectedValues);
    // };

    const toggleOption = (option: string) => {
      const isAlreadySelected = selectedValues.includes(option);

      if (isAlreadySelected) {
        const newSelectedValues = selectedValues.filter(
          (value) => value !== option
        );
        setSelectedValues(newSelectedValues);
        onValueChange(newSelectedValues);
      } else {
        // Cek batas maksimum jika diset
        if (maxSelected != null && selectedValues.length >= maxSelected) return;

        const newSelectedValues = [...selectedValues, option];
        setSelectedValues(newSelectedValues);
        onValueChange(newSelectedValues);
      }
    };

    const handleClear = () => {
      setSelectedValues([]);
      onValueChange([]);
    };

    const handleTogglePopover = () => {
      setIsPopoverOpen((prev) => !prev);
    };

    const clearExtraOptions = () => {
      const newSelectedValues = selectedValues.slice(0, maxCount);
      setSelectedValues(newSelectedValues);
      onValueChange(newSelectedValues);
    };

    // const toggleAll = () => {
    //   if (selectedValues.length === options.length) {
    //     handleClear();
    //   } else {
    //     const allValues = options.map((option) => option.value);
    //     setSelectedValues(allValues);
    //     onValueChange(allValues);
    //   }
    // };

    const toggleAll = () => {
      if (selectedValues.length === options.length) {
        handleClear();
      } else {
        let allValues = options.map((option) => option.value);

        if (maxSelected != null) {
          allValues = allValues.slice(0, maxSelected);
        }

        setSelectedValues(allValues);
        onValueChange(allValues);
      }
    };

    const renderOptions = () => {
      if (groupedOptions) {
        return Object.entries(groupedOptions).map(
          ([groupName, groupOptions]) => (
            <CommandGroup key={groupName} heading={groupName}>
              {groupOptions.map((option, index) => {
                const isSelected = selectedValues.includes(option.value);
                return (
                  <CommandItem
                    key={option.value + index}
                    onSelect={() => toggleOption(option.value)}
                    className="cursor-pointer"
                  >
                    <div
                      className={cn(
                        "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "opacity-50 [&_svg]:invisible"
                      )}
                    >
                      <CheckIcon className="h-4 w-4" />
                    </div>
                    {option.icon && (
                      <option.icon className="mr-2 h-4 w-4 text-muted-foreground" />
                    )}
                    <span className="truncate">{option.label}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          )
        );
      }

      return (
        <CommandGroup>
          {options.map((option, index) => {
            const isSelected = selectedValues.includes(option.value);
            return (
              <CommandItem
                key={option.value + index}
                onSelect={() => toggleOption(option.value)}
                className="cursor-pointer"
              >
                <div
                  className={cn(
                    "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "opacity-50 [&_svg]:invisible"
                  )}
                >
                  <CheckIcon className="h-4 w-4" />
                </div>
                {option.icon && (
                  <option.icon className="mr-2 h-4 w-4 text-muted-foreground" />
                )}
                <span className="truncate">{option.label}</span>
              </CommandItem>
            );
          })}
        </CommandGroup>
      );
    };

    return (
      <Popover
        open={isPopoverOpen}
        onOpenChange={setIsPopoverOpen}
        modal={modalPopover}
      >
        <PopoverTrigger asChild>
          <Button
            ref={ref}
            {...props}
            onClick={handleTogglePopover}
            className={cn(
              "flex w-full p-1 rounded-md border min-h-10 h-auto items-center justify-between bg-inherit hover:bg-inherit [&_svg]:pointer-events-auto",
              className
            )}
          >
            {selectedValues.length > 0 ? (
              <div className="flex justify-between items-center w-full">
                <div className="flex flex-wrap items-center">
                  {selectedValues.slice(0, maxCount).map((value, index) => {
                    const option = options.find((o) => o.value === value);
                    const IconComponent = option?.icon;
                    return (
                      <Badge
                        key={value + index}
                        className={cn(
                          isAnimating ? "animate-bounce" : "",
                          multiSelectVariants({ variant })
                        )}
                        style={{ animationDuration: `${animation}s` }}
                      >
                        {IconComponent && (
                          <IconComponent className="h-4 w-4 mr-2" />
                        )}
                        {option?.label}
                        <XCircle
                          className="ml-2 h-4 w-4 cursor-pointer"
                          onClick={(event) => {
                            event.stopPropagation();
                            toggleOption(value);
                          }}
                        />
                      </Badge>
                    );
                  })}
                  {selectedValues.length > maxCount && (
                    <Badge
                      className={cn(
                        "bg-transparent text-foreground border-foreground/1 hover:bg-transparent",
                        isAnimating ? "animate-bounce" : "",
                        multiSelectVariants({ variant })
                      )}
                      style={{ animationDuration: `${animation}s` }}
                    >
                      {`+ ${selectedValues.length - maxCount} more`}
                      <XCircle
                        className="ml-2 h-4 w-4 cursor-pointer"
                        onClick={(event) => {
                          event.stopPropagation();
                          clearExtraOptions();
                        }}
                      />
                    </Badge>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <XIcon
                    className="h-4 mx-2 cursor-pointer text-muted-foreground"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleClear();
                    }}
                  />
                  <Separator
                    orientation="vertical"
                    className="flex min-h-6 h-full"
                  />
                  <ChevronDown className="h-4 mx-2 cursor-pointer text-muted-foreground" />
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between w-full mx-auto">
                <span className="text-sm text-muted-foreground mx-3">
                  {placeholder}
                </span>
                <ChevronDown className="h-4 cursor-pointer text-muted-foreground mx-2" />
              </div>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto p-0"
          align="start"
          onEscapeKeyDown={() => setIsPopoverOpen(false)}
        >
          <Command>
            <CommandInput
              placeholder="Search..."
              onKeyDown={handleInputKeyDown}
            />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup>
                <CommandItem
                  key="all"
                  onSelect={toggleAll}
                  className="cursor-pointer"
                >
                  <div
                    className={cn(
                      "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                      selectedValues.length === options.length
                        ? "bg-primary text-primary-foreground"
                        : "opacity-50 [&_svg]:invisible"
                    )}
                  >
                    <CheckIcon className="h-4 w-4" />
                  </div>
                  <span>(Select All)</span>
                </CommandItem>
              </CommandGroup>
              {renderOptions()}
              <CommandSeparator />
              <CommandGroup>
                <div className="flex items-center justify-between">
                  {selectedValues.length > 0 && (
                    <>
                      <CommandItem
                        onSelect={handleClear}
                        className="flex-1 justify-center cursor-pointer"
                      >
                        Clear
                      </CommandItem>
                      <Separator
                        orientation="vertical"
                        className="flex min-h-6 h-full"
                      />
                    </>
                  )}
                  <CommandItem
                    onSelect={() => setIsPopoverOpen(false)}
                    className="flex-1 justify-center cursor-pointer max-w-full"
                  >
                    Close
                  </CommandItem>
                </div>
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
        {animation > 0 && selectedValues.length > 0 && (
          <WandSparkles
            className={cn(
              "cursor-pointer my-2 text-foreground bg-background w-3 h-3",
              isAnimating ? "" : "text-muted-foreground"
            )}
            onClick={() => setIsAnimating(!isAnimating)}
          />
        )}
      </Popover>
    );
  }
) as <T extends Record<string, any>>(
  props: MultiSelectProps<T> & { ref?: React.Ref<HTMLButtonElement> }
) => React.ReactElement;

// MultiSelect.displayName = "MultiSelect";
