<script lang="ts">
  import { fade, slide } from 'svelte/transition';
  import {
    ArrowRight,
    ArrowUpDown,
    Bike,
    Car,
    Clock,
    MapPin,
    MessageSquareText,
    Navigation,
    RotateCcw,
    Sparkles
  } from 'lucide-svelte';
  import {
    formatARS,
    type Landmark,
    type RideStatus,
    type Vehicle
  } from '$lib/data/picoTruncado';
  import PicoTruncadoMap from './PicoTruncadoMap.svelte';

  export type RideVehicleType = 'cercano' | 'auto' | 'moto' | 'bicicleta';

  interface Props {
    landmarks: Landmark[];
    vehicles: Vehicle[];
    selectedVehicle: Vehicle;
    originId: string;
    destinationId: string;
    vehicleType: RideVehicleType;
    deliveryNotes: string;
    rideStatus: RideStatus;
    onChangeOriginId: (id: string) => void;
    onChangeDestinationId: (id: string) => void;
    onSwapLocations: () => void;
    onClearLocations: () => void;
    onChangeVehicleType: (type: RideVehicleType) => void;
    onChangeDeliveryNotes: (notes: string) => void;
    onBookRide: (originCoords: { x: number; y: number }) => void;
    onOpenActiveOrder: () => void;
    estimatedPrice: number;
    distanceKm: number;
    etaMinutes: number;
  }

  let {
    landmarks,
    vehicles,
    selectedVehicle,
    originId,
    destinationId,
    vehicleType,
    deliveryNotes,
    rideStatus,
    onChangeOriginId,
    onChangeDestinationId,
    onSwapLocations,
    onClearLocations,
    onChangeVehicleType,
    onChangeDeliveryNotes,
    onBookRide,
    onOpenActiveOrder,
    estimatedPrice,
    distanceKm,
    etaMinutes
  }: Props = $props();

  const originLandmark = $derived(landmarks.find((l) => l.id === originId) ?? null);
  const destinationLandmark = $derived(landmarks.find((l) => l.id === destinationId) ?? null);
  const bothSelected = $derived(
    Boolean(originLandmark && destinationLandmark && originId !== destinationId)
  );
  const sameLocationWarning = $derived(
    Boolean(originId && destinationId && originId === destinationId)
  );
  const hasActiveOrder = $derived(rideStatus === 'searching' || rideStatus === 'en_route');
  const isSearching = $derived(rideStatus === 'searching');

  const VEHICLE_TYPE_OPTIONS: {
    id: RideVehicleType;
    label: string;
    subtitle: string;
    eta: string;
  }[] = [
    {
      id: 'cercano',
      label: 'Más cercano',
      subtitle: 'Asignación rápida',
      eta: '2-3 min'
    },
    {
      id: 'auto',
      label: 'Auto',
      subtitle: 'Confort · 4 plazas',
      eta: '3-4 min'
    },
    {
      id: 'moto',
      label: 'Moto',
      subtitle: 'Ágil · Envíos',
      eta: '2 min'
    },
    {
      id: 'bicicleta',
      label: 'Bicicleta',
      subtitle: 'Eco · Tramo corto',
      eta: '5 min'
    }
  ];

  const activeVehicleTypeLabel = $derived(
    VEHICLE_TYPE_OPTIONS.find((opt) => opt.id === vehicleType)?.label ?? 'Más cercano'
  );
</script>

<section
  class={`rounded-[34px] overflow-hidden transition-all duration-300 ${
    hasActiveOrder
      ? 'bg-[#111317] text-white border border-white/12 shadow-[0_20px_50px_rgba(17,19,23,0.26)]'
      : 'bg-white text-[#111317] border border-[#DED8D0] shadow-[0_14px_40px_rgba(17,19,23,0.07)]'
  }`}
>
  {#if hasActiveOrder}
    <!-- TRANSFORMED STATE: COMPACT ACTIVE RIDE SUMMARY CARD -->
    <div
      transition:slide={{ duration: 340 }}
      class="relative p-6 sm:p-7 overflow-hidden"
    >
      <div class="absolute -right-14 -top-14 w-56 h-56 rounded-full bg-[#CC4F1C]/22 blur-3xl pointer-events-none"></div>

      <div class="relative z-10 space-y-5">
        <!-- Top Status Row -->
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#CC4F1C]/22 border border-[#F5925B]/35 text-[#FFD2B8] text-[11.5px] font-bold">
            {#if isSearching}
              <span class="w-3 h-3 rounded-full border-2 border-[#F5925B]/35 border-t-[#F5925B] animate-spin"></span>
              <span>Buscando unidad cercana...</span>
            {:else}
              <span class="w-2 h-2 rounded-full bg-[#F5925B] animate-pulse"></span>
              <span>Viaje en curso · {selectedVehicle.driver.name} en camino</span>
            {/if}
          </div>

          <span class="inline-flex items-center gap-1.5 text-[12px] font-bold text-white/85 bg-white/10 px-3 py-1.5 rounded-full tabular-nums">
            <Clock class="w-3.5 h-3.5 text-[#F5925B]" />
            Llega en ~{etaMinutes} min
          </span>
        </div>

        <!-- Core Summary + Arrow Button to Detailed Tracking View -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div class="space-y-2 min-w-0">
            <p class="text-[11px] font-bold uppercase tracking-[0.14em] text-white/65">
              Resumen del pedido activo · {activeVehicleTypeLabel}
            </p>
            <h2 class="text-[20px] sm:text-[23px] font-extrabold tracking-tight text-white leading-snug truncate">
              {originLandmark?.shortName ?? 'Origen'} → {destinationLandmark?.shortName ?? 'Destino'}
            </h2>
            <div class="flex flex-wrap items-center gap-3 text-[12.5px] font-semibold text-white/80 tabular-nums">
              <span class="inline-flex items-center gap-1.5">
                <MapPin class="w-3.5 h-3.5 text-[#F5925B]" />
                {distanceKm.toFixed(1)} km
              </span>
              <span class="text-white/35">·</span>
              <span class="text-white font-extrabold">{formatARS(estimatedPrice)}</span>
              {#if !isSearching}
                <span class="text-white/35">·</span>
                <span>Patente {selectedVehicle.driver.plate}</span>
              {/if}
            </div>
          </div>

          <button
            type="button"
            onclick={onOpenActiveOrder}
            class="inline-flex items-center justify-center gap-3 pl-5 pr-3.5 py-3 rounded-full bg-gradient-to-r from-[#CC4F1C] to-[#B33F11] hover:from-[#B33F11] hover:to-[#9A330B] text-white text-[14px] font-bold shadow-[0_10px_26px_rgba(204,79,28,0.38)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer shrink-0 group"
          >
            <span>Seguimiento</span>
            <span class="w-8 h-8 rounded-full bg-white/18 group-hover:translate-x-0.5 transition-transform flex items-center justify-center">
              <ArrowRight class="w-4 h-4" />
            </span>
          </button>
        </div>

        <!-- Animated Progress Bar -->
        <div class="w-full h-1.5 bg-white/14 rounded-full overflow-hidden">
          <div
            class={`h-full bg-gradient-to-r from-[#CC4F1C] to-[#F5925B] rounded-full transition-all duration-700 ${
              isSearching ? 'w-1/3 animate-pulse' : 'animate-ride-progress'
            }`}
          ></div>
        </div>
      </div>
    </div>
  {:else}
    <!-- INITIAL STATE: QUICK RIDE REQUEST FORM ("PEDIR AHORA") -->
    <div transition:slide={{ duration: 320 }}>
      <!-- Top Header Strip -->
      <div class="px-6 pt-6 pb-4 flex items-center justify-between gap-3 border-b border-[#ECE6DF]">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-[14px] bg-[#111317] text-white flex items-center justify-center shadow-xs relative overflow-hidden shrink-0">
            <span class="absolute -right-2 -top-2 w-5 h-5 rounded-full bg-[#CC4F1C]/45 blur-xs"></span>
            <Navigation class="w-4 h-4 text-[#F5925B] fill-[#F5925B] -rotate-12 relative z-10" />
          </div>
          <div>
            <span class="block text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#9A330B]">
              PEDIDO RÁPIDO · PICO TRUNCADO
            </span>
            <h2 class="text-[20px] sm:text-[22px] font-extrabold tracking-tight text-[#111317] leading-tight">
              ¿A dónde vamos hoy?
            </h2>
          </div>
        </div>

        {#if originId || destinationId}
          <button
            type="button"
            onclick={onClearLocations}
            class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F7F4F0] border border-[#DCD5CC] text-[12px] font-semibold text-[#3D3833] hover:text-[#111317] hover:border-[#CC4F1C] transition-colors cursor-pointer"
          >
            <RotateCcw class="w-3.5 h-3.5" />
            Limpiar
          </button>
        {/if}
      </div>

      <div class="p-6 space-y-5">
        <!-- 1. COLLAPSIBLE VISUAL ROUTE MAP SKETCH (Between header and selectors) -->
        {#if bothSelected && originLandmark && destinationLandmark}
          <div transition:slide={{ duration: 360 }} class="space-y-2.5">
            <div class="flex items-center justify-between px-1">
              <div class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-[#CC4F1C] animate-pulse"></span>
                <span class="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9A330B]">
                  Vista previa del recorrido
                </span>
              </div>
              <div class="flex items-center gap-2 text-[12px] font-bold text-[#3D3833] tabular-nums">
                <span>{distanceKm.toFixed(1)} km</span>
                <span class="text-[#B8AEA3]">·</span>
                <span>~{etaMinutes} min</span>
              </div>
            </div>

            <div class="relative h-[225px] sm:h-[255px] rounded-[26px] overflow-hidden shadow-[0_10px_28px_rgba(17,19,23,0.08)]">
              <PicoTruncadoMap
                {vehicles}
                {selectedVehicle}
                {landmarks}
                origin={originLandmark}
                destination={destinationLandmark}
                mode="preview"
                {rideStatus}
              />

              <div class="absolute bottom-3 left-3 z-30 bg-[#111317] text-white px-3.5 py-1.5 rounded-full text-[11.5px] font-semibold border border-white/15 flex items-center gap-2 shadow-md pointer-events-none">
                <MapPin class="w-3.5 h-3.5 text-[#F5925B]" />
                <span>{originLandmark.shortName} → {destinationLandmark.shortName}</span>
              </div>
            </div>
          </div>
        {/if}

        <!-- 2. LOCATION SELECTORS -->
        <div class="bg-[#F7F4F0] rounded-[24px] p-4 border border-[#DCD5CC] relative">
          <div class="flex items-center gap-3.5">
            <div class="flex flex-col items-center gap-1 py-1">
              <span class="w-2.5 h-2.5 rounded-full bg-[#111317]"></span>
              <span class="w-0.5 h-7 bg-gradient-to-b from-[#111317]/45 to-[#CC4F1C] rounded-full"></span>
              <span class="w-2.5 h-2.5 rounded-full border-2 border-[#CC4F1C] bg-white"></span>
            </div>

            <div class="flex-1 min-w-0 space-y-3">
              <div>
                <label
                  for="quick-origin-select"
                  class="block text-[10.5px] font-bold uppercase tracking-wider text-[#554F49]"
                >
                  Punto de partida
                </label>
                <select
                  id="quick-origin-select"
                  value={originId}
                  onchange={(e) => onChangeOriginId(e.currentTarget.value)}
                  class={`w-full bg-transparent text-[14.5px] font-semibold focus:outline-none cursor-pointer truncate mt-0.5 ${
                    originId ? 'text-[#111317]' : 'text-[#5E5851]'
                  }`}
                >
                  <option value="">Seleccionar ubicación de origen...</option>
                  {#each landmarks as l (l.id)}
                    <option value={l.id}>{l.name}</option>
                  {/each}
                </select>
              </div>

              <div class="h-px bg-[#DDD6CD]"></div>

              <div>
                <label
                  for="quick-destination-select"
                  class="block text-[10.5px] font-bold uppercase tracking-wider text-[#554F49]"
                >
                  Destino en Pico Truncado
                </label>
                <select
                  id="quick-destination-select"
                  value={destinationId}
                  onchange={(e) => onChangeDestinationId(e.currentTarget.value)}
                  class={`w-full bg-transparent text-[14.5px] font-semibold focus:outline-none cursor-pointer truncate mt-0.5 ${
                    destinationId ? 'text-[#111317]' : 'text-[#5E5851]'
                  }`}
                >
                  <option value="">Seleccionar destino en Pico Truncado...</option>
                  {#each landmarks as l (l.id)}
                    <option value={l.id}>{l.name}</option>
                  {/each}
                </select>
              </div>
            </div>

            <button
              type="button"
              disabled={!originId && !destinationId}
              onclick={onSwapLocations}
              title="Invertir origen y destino"
              class="w-9 h-9 rounded-full bg-white border border-[#D4CCC2] flex items-center justify-center text-[#111317] hover:bg-[#CC4F1C] hover:border-[#CC4F1C] hover:text-white transition-colors shrink-0 disabled:opacity-45 cursor-pointer shadow-2xs"
            >
              <ArrowUpDown class="w-4 h-4" />
            </button>
          </div>
        </div>

        {#if sameLocationWarning}
          <p
            transition:slide={{ duration: 180 }}
            class="text-[12.5px] font-semibold text-[#9A330B] bg-[#FDF2EA] border border-[#EBB897] rounded-2xl px-4 py-2.5"
          >
            El origen y el destino son iguales. Elegí dos puntos distintos para ver el recorrido.
          </p>
        {/if}

        <!-- 3. VEHICLE TYPE SELECTOR -->
        <div>
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-[14.5px] font-bold text-[#111317]">Elegí el tipo de vehículo</h3>
            <span class="text-[12px] font-bold text-[#9A330B] bg-[#FDF2EA] border border-[#F2CBB2] px-2.5 py-0.5 rounded-full">
              {activeVehicleTypeLabel}
            </span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {#each VEHICLE_TYPE_OPTIONS as option (option.id)}
              {@const active = vehicleType === option.id}
              <button
                type="button"
                onclick={() => onChangeVehicleType(option.id)}
                class={`group relative rounded-[20px] p-3.5 text-left transition-all border cursor-pointer flex flex-col justify-between min-h-[114px] ${
                  active
                    ? 'bg-[#FDF2EA] border-[#CC4F1C] ring-2 ring-[#CC4F1C]/15 shadow-xs'
                    : 'bg-white border-[#DDD6CD] hover:border-[#CC4F1C]/60 hover:bg-[#FCF9F6]'
                }`}
              >
                <div class="flex items-center justify-between gap-2 mb-2.5">
                  <div
                    class={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                      active
                        ? 'bg-[#111317] text-[#F5925B]'
                        : 'bg-[#F4F0EB] text-[#111317] group-hover:bg-[#FDF2EA] group-hover:text-[#9A330B]'
                    }`}
                  >
                    {#if option.id === 'cercano'}
                      <Sparkles class="w-4 h-4" />
                    {:else if option.id === 'auto'}
                      <Car class="w-4 h-4" />
                    {:else if option.id === 'moto'}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="w-4 h-4"
                      >
                        <circle cx="5.5" cy="17.5" r="3" />
                        <circle cx="18.5" cy="17.5" r="3" />
                        <path d="M15 6h3l2 5-3 3h-5l-2-4H6" />
                        <path d="M12 14l2-4" />
                      </svg>
                    {:else}
                      <Bike class="w-4 h-4" />
                    {/if}
                  </div>

                  <span
                    class={`text-[10.5px] font-bold px-2 py-0.5 rounded-full tabular-nums ${
                      active
                        ? 'bg-[#CC4F1C]/15 text-[#9A330B]'
                        : 'bg-[#F2EDE7] text-[#4B4640]'
                    }`}
                  >
                    {option.eta}
                  </span>
                </div>

                <div>
                  <p class="text-[13.5px] font-bold text-[#111317] leading-snug">
                    {option.label}
                  </p>
                  <p class="text-[11px] font-medium text-[#554F49] leading-tight mt-0.5">
                    {option.subtitle}
                  </p>
                </div>
              </button>
            {/each}
          </div>
        </div>

        <!-- 4. DELIVERY / RIDE DESCRIPTION FIELD -->
        <div>
          <div class="flex items-center justify-between mb-2">
            <label
              for="delivery-notes"
              class="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#111317]"
            >
              <MessageSquareText class="w-4 h-4 text-[#B33F11]" />
              Indicaciones para el conductor / delivery
            </label>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#5E5851]">
              Opcional
            </span>
          </div>
          <textarea
            id="delivery-notes"
            rows="2"
            value={deliveryNotes}
            oninput={(e) => onChangeDeliveryNotes(e.currentTarget.value)}
            placeholder="Ej: Casa con portón negro, tocar timbre 2B, o retirar paquete a nombre de Valentín..."
            class="w-full rounded-[20px] bg-[#F7F4F0] border border-[#DCD5CC] px-4 py-3 text-[13.5px] font-medium text-[#111317] placeholder:text-[#666058] focus:outline-none focus:border-[#CC4F1C] focus:bg-white focus:ring-2 focus:ring-[#CC4F1C]/15 transition-all resize-none"
          ></textarea>
        </div>

        <!-- 5. FARE SUMMARY & "PEDIR AHORA" CTA -->
        <div
          in:fade={{ duration: 180 }}
          class="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE4DC]"
        >
          <div>
            <p class="text-[11px] font-bold uppercase tracking-wider text-[#554F49]">
              Tarifa estimada · {activeVehicleTypeLabel}
            </p>
            {#if bothSelected}
              <div class="flex items-baseline gap-1.5 mt-0.5">
                <span class="text-[28px] font-extrabold tracking-tight text-[#111317] tabular-nums">
                  {formatARS(estimatedPrice)}
                </span>
                <span class="text-xs font-semibold text-[#554F49]">/ viaje</span>
              </div>
            {:else}
              <div class="flex items-baseline gap-1.5 mt-0.5">
                <span class="text-[22px] font-extrabold tracking-tight text-[#111317] tabular-nums">
                  Desde {formatARS(estimatedPrice)}
                </span>
                <span class="text-xs font-semibold text-[#554F49]">· elegí 2 ubicaciones</span>
              </div>
            {/if}
          </div>

          <button
            type="button"
            disabled={!bothSelected}
            onclick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              onBookRide({
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2
              });
            }}
            class="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#CC4F1C] to-[#B33F11] text-white text-[14.5px] font-bold shadow-[0_10px_24px_rgba(179,63,17,0.28)] hover:from-[#B33F11] hover:to-[#9A330B] hover:scale-[1.02] active:scale-[0.97] transition-all cursor-pointer disabled:bg-none disabled:bg-[#E4DFD8] disabled:text-[#5E5851] disabled:shadow-none disabled:hover:scale-100 disabled:cursor-not-allowed"
          >
            Pedir Ahora
          </button>
        </div>
      </div>
    </div>
  {/if}
</section>
