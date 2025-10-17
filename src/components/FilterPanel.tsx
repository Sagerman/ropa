import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useFilterStore } from '@/stores/filterStore';

const FilterPanel = () => {
  const { filters, setColorFilter, setSizeFilter, setPriceRange, clearFilters } = useFilterStore();

  const colors = ['Black', 'White', 'Red', 'Blue', 'Green', 'Yellow'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Filters</h2>
        <button
          onClick={clearFilters}
          className="text-sm text-primary hover:text-primary/80 cursor-pointer font-normal"
        >
          Clear all
        </button>
      </div>

      <Accordion type="multiple" defaultValue={['colors', 'sizes', 'price']} className="w-full">
        <AccordionItem value="colors">
          <AccordionTrigger className="text-base font-medium text-foreground">
            Colors
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {colors.map((color) => (
                <div key={color} className="flex items-center space-x-2">
                  <Checkbox
                    id={`color-${color}`}
                    checked={filters.colors.includes(color)}
                    onCheckedChange={(checked) => setColorFilter(color, checked as boolean)}
                  />
                  <Label
                    htmlFor={`color-${color}`}
                    className="text-sm font-normal text-foreground cursor-pointer"
                  >
                    {color}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="sizes">
          <AccordionTrigger className="text-base font-medium text-foreground">
            Sizes
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {sizes.map((size) => (
                <div key={size} className="flex items-center space-x-2">
                  <Checkbox
                    id={`size-${size}`}
                    checked={filters.sizes.includes(size)}
                    onCheckedChange={(checked) => setSizeFilter(size, checked as boolean)}
                  />
                  <Label
                    htmlFor={`size-${size}`}
                    className="text-sm font-normal text-foreground cursor-pointer"
                  >
                    {size}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price">
          <AccordionTrigger className="text-base font-medium text-foreground">
            Price Range
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <Slider
                min={0}
                max={500}
                step={10}
                value={filters.priceRange}
                onValueChange={setPriceRange}
                className="w-full"
              />
              <div className="flex items-center justify-between text-sm text-foreground">
                <span>${filters.priceRange[0]}</span>
                <span>${filters.priceRange[1]}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default FilterPanel;
