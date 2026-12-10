<script lang="ts">
  import {
    Check,
    Snowflake,
    Briefcase,
    Compass,
    Wifi,
    PawPrint,
    X,
    Star,
    Clock,
    Navigation,
    Sparkles,
    Car,
    Zap
  } from 'lucide-svelte';
  import {
    formatARS,
    type Vehicle,
    type VehicleCategory
  } from '$lib/data/picoTruncado';

  interface Props {
    vehicles: Vehicle[];
    selectedVehicle: Vehicle;
    onSelectAndBook: (vehicle: Vehicle) => void;
    selectedCategory: VehicleCategory | 'all';
    onChangeCategory: (cat: VehicleCategory | 'all') => void;
    minPrice: number;
    maxPrice: number;
    onChangeMinPrice: (val: number) => void;
    onChangeMaxPrice: (val: number) => void;
    selectedTags: string[];
    onToggleTag: (tag: string) => void;
    onResetFilters: () => void;
  }

  let {
    vehicles,
    selectedVehicle,
    onSelectAndBook,
    selectedCategory,
    onChangeCategory,
    minPrice,
    maxPrice,
    onChangeMinPrice,
    onChangeMaxPrice,
    selectedTags,
    onToggleTag,
    onResetFilters
  }: Props = $props();

  const CATEGORIES: {
    id: VehicleCategory | 'all';
    label: string;
    subtitle: string;
  }[] = [
    { id: 'all', label: 'Todos', subtitle: 'Flota total' },
    { id: 'ejecutivo', label: 'Ejecutivo', subtitle: 'Sedán Premium' },
    { id: '4x4', label: '4x4 Ruta', subtitle: 'Yacimientos' },
    { id: 'electrico', label: 'Eléctrico', subtitle: 'Cero ruido' }
  ];

  const FEATURE_TAGS = [
    'Climatización',
    'Baúl amplio',
    'Tracción 4x4',
    'Wi-Fi a bordo',
    'Apto mascotas'
  ] as const;

  const HISTOGRAM_BARS = [
    14, 18, 22, 28, 34, 42, 54, 66, 78, 88, 96, 100, 92, 84, 76, 68, 58, 48, 38, 30, 22, 16
  ];

  const MIN_BOUND = 2500;
  const MAX_BOUND = 5500;

  const filteredVehicles = $derived(
    vehicles.filter((v) => {
      const catMatch = selectedCategory === 'all' || v.category === selectedCategory;
      const priceMatch = v.priceTrip >= minPrice && v.priceTrip <= maxPrice;
      const tagsMatch = selectedTags.every((t) => v.tags.includes(t));
      return catMatch && priceMatch && tagsMatch;
    })
  );

  const minPercent = $derived(((minPrice - MIN_BOUND) / (MAX_BOUND - MIN_BOUND)) * 100);
  const maxPercent = $derived(((maxPrice - MIN_BOUND) / (MAX_BOUND - MIN_BOUND)) * 100);
  const hasActiveFilters = $derived(
    selectedCategory !== 'all' ||
      selectedTags.length > 0 ||
      minPrice > MIN_BOUND ||
      maxPrice < MAX_BOUND
  );
</script>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
  <!-- Left Filter Panel -->
  <div class="lg:col-span-5 bg-white rounded-[32px] border border-[#DED8D0] shadow-[0_14px_40px_rgba(17,19,23,0.06)] overflow-hidden">
    <!-- Top Obsidian Active Filter Chips Bar -->
    <div class="bg-[#111317] px-5 py-4 flex items-center justify-between gap-2 flex-wrap">
      <div class="flex items-center gap-2 flex-wrap">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#CC4F1C]/28 border border-[#F5925B]/45 text-[#FFD2B8] text-[11.5px] font-bold tabular-nums">
          {formatARS(minPrice)} – {formatARS(maxPrice)}
        </span>
        {#if selectedCategory !== 'all'}
          <button
            type="button"
            onclick={() => onChangeCategory('all')}
            class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/16 text-white text-[11.5px] font-bold hover:bg-white/25 transition-colors cursor-pointer"
          >
            {CATEGORIES.find((c) => c.id === selectedCategory)?.label}
            <X class="w-3 h-3" />
          </button>
        {/if}
        {#each selectedTags as tag (tag)}
          <button
            type="button"
            onclick={() => onToggleTag(tag)}
            class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/16 text-white text-[11.5px] font-bold hover:bg-white/25 transition-colors cursor-pointer"
          >
            {tag}
            <X class="w-3 h-3" />
          </button>
        {/each}
      </div>

      {#if hasActiveFilters}
        <button
          type="button"
          onclick={onResetFilters}
          class="text-[11.5px] font-bold text-[#F5925B] hover:text-white transition-colors cursor-pointer"
        >
          Limpiar
        </button>
      {/if}
    </div>

    <div class="p-6 space-y-6">
      <!-- Categories Grid -->
      <div>
        <h3 class="text-[15px] font-bold text-[#111317] mb-3">
          Categorías en Pico Truncado
        </h3>
        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2.5">
          {#each CATEGORIES as cat (cat.id)}
            {@const active = selectedCategory === cat.id}
            <button
              type="button"
              onclick={() => onChangeCategory(cat.id)}
              class={`rounded-[20px] p-3.5 flex flex-col items-center justify-center text-center transition-all cursor-pointer border ${
                active
                  ? 'bg-[#FDF2EA] border-[#CC4F1C] text-[#111317] shadow-xs ring-1 ring-[#CC4F1C]/20'
                  : 'bg-white border-[#DDD6CD] text-[#3D3833] hover:border-[#CC4F1C]/60'
              }`}
            >
              <div class={`mb-2 ${active ? 'text-[#B33F11]' : 'text-[#111317]'}`}>
                {#if cat.id === 'all'}
                  <Sparkles class="w-5 h-5" />
                {:else if cat.id === 'ejecutivo'}
                  <Car class="w-5 h-5" />
                {:else if cat.id === '4x4'}
                  <Compass class="w-5 h-5" />
                {:else}
                  <Zap class="w-5 h-5" />
                {/if}
              </div>
              <span class="text-[12.5px] font-bold text-[#111317] flex items-center gap-1">
                {#if active}
                  <Check class="w-3 h-3 stroke-[3] text-[#B33F11]" />
                {/if}
                {cat.label}
              </span>
              <span class="text-[10.5px] font-medium text-[#554F49] mt-0.5">{cat.subtitle}</span>
            </button>
          {/each}
        </div>
      </div>

      <!-- Price per Trip Dual-Range Slider + Histogram -->
      <div>
        <div class="flex items-center justify-between mb-2">
          <h3 class="text-[15px] font-bold text-[#111317]">Tarifa por Viaje</h3>
          <span class="text-[11.5px] font-semibold text-[#554F49]">ARS estimados</span>
        </div>

        <div class="h-16 flex items-end gap-[3px] px-1 pt-2">
          {#each HISTOGRAM_BARS as height, idx (idx)}
            {@const barPercent = (idx / (HISTOGRAM_BARS.length - 1)) * 100}
            {@const inRange = barPercent >= minPercent && barPercent <= maxPercent}
            <div
              style={`height: ${height}%;`}
              class={`flex-1 rounded-t-full transition-colors duration-200 ${
                inRange
                  ? 'bg-gradient-to-t from-[#B33F11] to-[#E6743D]'
                  : 'bg-[#DDD7CF]'
              }`}
            ></div>
          {/each}
        </div>

        <div class="relative h-6 flex items-center">
          <div class="w-full h-1.5 bg-[#E0D9D0] rounded-full relative">
            <div
              style={`left: ${minPercent}%; width: ${Math.max(maxPercent - minPercent, 0)}%;`}
              class="absolute top-0 bottom-0 bg-[#CC4F1C] rounded-full"
            ></div>
          </div>

          <input
            type="range"
            min={MIN_BOUND}
            max={MAX_BOUND}
            step={100}
            value={minPrice}
            oninput={(e) => {
              const val = Math.min(Number(e.currentTarget.value), maxPrice - 300);
              onChangeMinPrice(val);
            }}
            class="luxury-range absolute inset-0 w-full"
          />
          <input
            type="range"
            min={MIN_BOUND}
            max={MAX_BOUND}
            step={100}
            value={maxPrice}
            oninput={(e) => {
              const val = Math.max(Number(e.currentTarget.value), minPrice + 300);
              onChangeMaxPrice(val);
            }}
            class="luxury-range absolute inset-0 w-full"
          />
        </div>

        <div class="flex items-center justify-between gap-3 mt-3">
          <div class="flex-1 bg-[#F7F4F0] border border-[#DCD5CC] rounded-2xl px-4 py-2.5 text-[13.5px] font-bold text-[#111317] tabular-nums text-center">
            {formatARS(minPrice)}
          </div>
          <span class="text-[#787068] font-bold">–</span>
          <div class="flex-1 bg-[#F7F4F0] border border-[#DCD5CC] rounded-2xl px-4 py-2.5 text-[13.5px] font-bold text-[#111317] tabular-nums text-center">
            {formatARS(maxPrice)}
          </div>
        </div>
      </div>

      <!-- Features Toggle Pills -->
      <div>
        <h3 class="text-[15px] font-bold text-[#111317] mb-3">Comodidades</h3>
        <div class="flex flex-wrap gap-2">
          {#each FEATURE_TAGS as tag (tag)}
            {@const active = selectedTags.includes(tag)}
            <button
              type="button"
              onclick={() => onToggleTag(tag)}
              class={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-[12.5px] font-bold border transition-all cursor-pointer ${
                active
                  ? 'bg-[#111317] text-white border-[#111317] shadow-xs'
                  : 'bg-white text-[#2F2B27] border-[#DDD6CD] hover:border-[#CC4F1C]'
              }`}
            >
              <span class={active ? 'text-[#F5925B]' : 'text-[#554F49]'}>
                {#if tag === 'Climatización'}
                  <Snowflake class="w-3.5 h-3.5" />
                {:else if tag === 'Baúl amplio'}
                  <Briefcase class="w-3.5 h-3.5" />
                {:else if tag === 'Tracción 4x4'}
                  <Compass class="w-3.5 h-3.5" />
                {:else if tag === 'Wi-Fi a bordo'}
                  <Wifi class="w-3.5 h-3.5" />
                {:else}
                  <PawPrint class="w-3.5 h-3.5" />
                {/if}
              </span>
              {tag}
            </button>
          {/each}
        </div>
      </div>

      <div class="pt-1">
        <div class="w-full py-3.5 px-5 rounded-full bg-[#111317] text-white flex items-center justify-center gap-2.5 text-[14px] font-bold shadow-[0_8px_22px_rgba(17,19,23,0.2)]">
          <span>
            Mostrando {filteredVehicles.length}
            {filteredVehicles.length === 1 ? 'Vehículo' : 'Vehículos'}
          </span>
          <span class="w-2 h-2 rounded-full bg-[#F5925B]"></span>
        </div>
      </div>
    </div>
  </div>

  <!-- Right Filtered Fleet Grid -->
  <div class="lg:col-span-7 space-y-4">
    <div class="flex items-center justify-between px-1">
      <div>
        <h2 class="text-xl font-extrabold tracking-tight text-[#111317]">
          Flota Disponible Ahora
        </h2>
        <p class="text-xs font-medium text-[#4B4640] mt-0.5">
          Unidades activas verificadas en Pico Truncado · Respuesta promedio 3.8 min
        </p>
      </div>
      <span class="px-3.5 py-1.5 rounded-full bg-[#FDF2EA] border border-[#EBB897] text-xs font-bold text-[#9A330B] tabular-nums">
        {filteredVehicles.length} disponibles
      </span>
    </div>

    {#if filteredVehicles.length === 0}
      <div class="bg-white rounded-[28px] border border-[#DED8D0] p-12 text-center space-y-3">
        <p class="text-base font-bold text-[#111317]">
          No encontramos vehículos con esos filtros
        </p>
        <p class="text-xs font-medium text-[#4B4640]">
          Probá ampliando el rango de tarifa o quitando alguna comodidad.
        </p>
        <button
          type="button"
          onclick={onResetFilters}
          class="mt-2 px-5 py-2.5 rounded-full bg-[#CC4F1C] text-white text-xs font-bold hover:bg-[#B33F11] transition-colors cursor-pointer"
        >
          Restablecer filtros
        </button>
      </div>
    {:else}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {#each filteredVehicles as v (v.id)}
          {@const isSelected = v.id === selectedVehicle.id}
          {@const isApricot = v.imageBg === 'blush'}
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <!-- svelte-ignore a11y_no_static_element_interactions -->
          <div
            onclick={() => onSelectAndBook(v)}
            class={`rounded-[28px] overflow-hidden cursor-pointer border transition-all duration-200 hover:-translate-y-0.5 flex flex-col ${
              isSelected
                ? 'ring-2 ring-[#CC4F1C] border-[#CC4F1C] shadow-lg'
                : 'border-[#DED8D0] shadow-[0_8px_24px_rgba(17,19,23,0.06)] hover:border-[#CC4F1C]/60 hover:shadow-md'
            } bg-white`}
          >
            <div
              class={`p-4 pb-2 relative overflow-hidden ${
                isApricot ? 'bg-[#FDF5F0] text-[#111317]' : 'bg-[#111317] text-white'
              }`}
            >
              <div class="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-wider">
                <span
                  class={`px-2.5 py-1 rounded-full ${
                    isApricot
                      ? 'bg-[#CC4F1C]/12 text-[#9A330B]'
                      : 'bg-[#F5925B]/20 text-[#FFD2B8]'
                  }`}
                >
                  {v.categoryLabel}
                </span>
                <span class="inline-flex items-center gap-1 tabular-nums">
                  <Star class="w-3 h-3 fill-[#F5925B] text-[#F5925B]" />
                  {v.driver.rating.toFixed(2)}
                </span>
              </div>

              <div class="my-2 flex items-center justify-center overflow-hidden">
                <img
                  src={v.image}
                  alt={v.name}
                  style="-webkit-mask-image: radial-gradient(ellipse 68% 66% at 50% 52%, black 48%, transparent 94%); mask-image: radial-gradient(ellipse 68% 66% at 50% 52%, black 48%, transparent 94%);"
                  class="h-[124px] w-full object-contain scale-110"
                />
              </div>
            </div>

            <div class="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div class="flex items-baseline justify-between gap-2">
                  <h3 class="text-[16px] font-extrabold text-[#111317]">{v.name}</h3>
                  <span class="text-[15.5px] font-extrabold text-[#111317] tabular-nums">
                    {formatARS(v.priceTrip)}
                  </span>
                </div>
                <div class="flex items-center gap-3 mt-1 text-[11.5px] font-semibold text-[#4B4640] tabular-nums">
                  <span class="inline-flex items-center gap-1">
                    <Clock class="w-3 h-3 text-[#554F49]" />
                    {v.etaMinutes} min
                  </span>
                  <span class="inline-flex items-center gap-1">
                    <Navigation class="w-3 h-3 text-[#554F49]" />
                    {v.distanceMeters < 1000
                      ? `${v.distanceMeters} m`
                      : `${(v.distanceMeters / 1000).toFixed(1)} km`}
                  </span>
                  <span>· {v.driver.name.split(' ')[0]}</span>
                </div>
              </div>

              <div class="flex items-center justify-between pt-2.5 border-t border-[#ECE6DF]">
                <div class="flex items-center gap-1.5 flex-wrap">
                  {#each v.tags.slice(0, 2) as tag (tag)}
                    <span class="text-[10.5px] font-semibold text-[#3D3833] bg-[#F4F0EB] px-2.5 py-0.5 rounded-full">
                      {tag}
                    </span>
                  {/each}
                </div>
                <span class="text-[12.5px] font-bold text-[#9A330B]">
                  Reservar →
                </span>
              </div>
            </div>
          </div>
        {/each}
      </div>
    {/if}
  </div>
</div>
