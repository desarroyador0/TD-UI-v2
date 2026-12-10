<script lang="ts">
  import { fade, fly, slide } from 'svelte/transition';
  import {
    ArrowUpDown,
    Bike,
    Car,
    CheckCircle2,
    Clock,
    MapPin,
    MessageSquareText,
    Navigation,
    Phone,
    RotateCcw,
    Sparkles,
    X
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
    onBookRide: () => void;
    onCancelRide: () => void;
    onCompleteRide: () => void;
    onOpenFullMap: () => void;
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
    onCancelRide,
    onCompleteRide,
    onOpenFullMap,
    estimatedPrice,
    distanceKm,
    etaMinutes
  }: Props = $props();

  const originLandmark = $derived(landmarks.find((l) => l.id === originId) ?? null);
  const destinationLandmark = $derived(landmarks.find((l) => l.id === destinationId) ?? null);
  const bothSelected = $derived(
    Boolean(originLandmark && destinationLandmark && originId !== destinationId)
  );
  const sameLocationWarning = $derived(Boolean(originId && destinationId && originId === destinationId));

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
  class="bg-white rounded-[34px] border border-[#DED8D0] shadow-[0_14px_40px_rgba(17,19,23,0.07)] overflow-hidden"
>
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
        disabled={rideStatus !== 'idle'}
        onclick={onClearLocations}
        class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F7F4F0] border border-[#DCD5CC] text-[12px] font-semibold text-[#3D3833] hover:text-[#111317] hover:border-[#CC4F1C] transition-colors cursor-pointer disabled:opacity-40"
      >
        <RotateCcw class="w-3.5 h-3.5" />
        Limpiar
      </button>
    {/if}
  </div>

  <div class="p-6 space-y-5">
    <!-- 1. COLLAPSIBLE VISUAL ROUTE MAP SKETCH (Opens between header and selectors) -->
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

          <button
            type="button"
            onclick={onOpenFullMap}
            class="absolute bottom-3 right-3 z-30 bg-white hover:bg-[#111317] text-[#111317] hover:text-white px-3.5 py-1.5 rounded-full text-[11.5px] font-bold shadow-md border border-[#D8D1C8] transition-colors cursor-pointer"
          >
            Ampliar mapa →
          </button>
        </div>
      </div>
    {/if}

    <!-- 2. LOCATION SELECTORS (High-contrast warm alabaster well) -->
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
              disabled={rideStatus !== 'idle'}
              onchange={(e) => onChangeOriginId(e.currentTarget.value)}
              class={`w-full bg-transparent text-[14.5px] font-semibold focus:outline-none cursor-pointer disabled:opacity-70 truncate mt-0.5 ${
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
              disabled={rideStatus !== 'idle'}
              onchange={(e) => onChangeDestinationId(e.currentTarget.value)}
              class={`w-full bg-transparent text-[14.5px] font-semibold focus:outline-none cursor-pointer disabled:opacity-70 truncate mt-0.5 ${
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
          disabled={rideStatus !== 'idle' || (!originId && !destinationId)}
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

    <!-- 3. VEHICLE TYPE SELECTOR (Más cercano, Auto, Moto, Bicicleta) -->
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
            disabled={rideStatus !== 'idle'}
            onclick={() => onChangeVehicleType(option.id)}
            class={`group relative rounded-[20px] p-3.5 text-left transition-all border cursor-pointer disabled:opacity-60 flex flex-col justify-between min-h-[114px] ${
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

    <!-- 4. DELIVERY / RIDE DESCRIPTION & INDICATIONS FIELD -->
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
        disabled={rideStatus !== 'idle'}
        oninput={(e) => onChangeDeliveryNotes(e.currentTarget.value)}
        placeholder="Ej: Casa con portón negro, tocar timbre 2B, o retirar paquete a nombre de Valentín..."
        class="w-full rounded-[20px] bg-[#F7F4F0] border border-[#DCD5CC] px-4 py-3 text-[13.5px] font-medium text-[#111317] placeholder:text-[#666058] focus:outline-none focus:border-[#CC4F1C] focus:bg-white focus:ring-2 focus:ring-[#CC4F1C]/15 transition-all resize-none disabled:opacity-65"
      ></textarea>
    </div>

    <!-- 5. FARE SUMMARY & PRIMARY "PEDIR AHORA" CTA / LIVE STATUS -->
    {#if rideStatus === 'idle'}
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
          onclick={onBookRide}
          class="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#CC4F1C] to-[#B33F11] text-white text-[14.5px] font-bold shadow-[0_10px_24px_rgba(179,63,17,0.28)] hover:from-[#B33F11] hover:to-[#9A330B] hover:scale-[1.02] active:scale-[0.97] transition-all cursor-pointer disabled:bg-none disabled:bg-[#E4DFD8] disabled:text-[#5E5851] disabled:shadow-none disabled:hover:scale-100 disabled:cursor-not-allowed"
        >
          Pedir Ahora
        </button>
      </div>
    {:else if rideStatus === 'searching'}
      <div
        in:fly={{ y: 6, duration: 200 }}
        class="rounded-[22px] bg-[#111317] text-white p-4 flex items-center justify-between gap-3 border border-white/12"
      >
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-full border-2 border-white/25 border-t-[#F5925B] animate-spin shrink-0"></div>
          <div>
            <p class="text-[13.5px] font-bold text-white">
              Buscando {activeVehicleTypeLabel.toLowerCase()} en Pico Truncado...
            </p>
            <p class="text-[12px] text-white/80">
              Notificando a la unidad más cercana
            </p>
          </div>
        </div>
        <button
          type="button"
          onclick={onCancelRide}
          class="w-8 h-8 rounded-full bg-white/14 hover:bg-white/24 flex items-center justify-center transition-colors cursor-pointer"
          title="Cancelar solicitud"
        >
          <X class="w-4 h-4" />
        </button>
      </div>
    {:else if rideStatus === 'completed'}
      <div
        in:fade={{ duration: 200 }}
        class="rounded-[22px] bg-[#FDF2EA] border border-[#EBB897] p-4 flex items-center justify-between gap-3"
      >
        <div class="flex items-center gap-3">
          <CheckCircle2 class="w-7 h-7 text-[#B33F11] shrink-0" />
          <div>
            <p class="text-[14px] font-bold text-[#111317]">¡Viaje finalizado con éxito!</p>
            <p class="text-[12px] font-medium text-[#5C3622]">
              Se registró {formatARS(estimatedPrice)} ({activeVehicleTypeLabel}) en tu historial.
            </p>
          </div>
        </div>
        <button
          type="button"
          onclick={onCancelRide}
          class="px-4 py-1.5 rounded-full bg-[#111317] text-white text-xs font-bold hover:bg-[#B33F11] transition-colors cursor-pointer"
        >
          Listo
        </button>
      </div>
    {:else}
      <div
        in:fly={{ y: 8, duration: 220 }}
        class="rounded-[22px] bg-[#111317] text-white p-4 space-y-3 border border-white/12"
      >
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-2 h-2 rounded-full bg-[#F5925B] animate-pulse shrink-0"></span>
            <span class="text-[13px] font-bold truncate text-white">
              {selectedVehicle.driver.name} ({activeVehicleTypeLabel}) está en camino
            </span>
          </div>
          <span class="inline-flex items-center gap-1 text-[11.5px] font-bold bg-[#F5925B]/20 text-[#FBB086] px-2.5 py-1 rounded-full tabular-nums shrink-0">
            <Clock class="w-3 h-3" />
            {etaMinutes} min
          </span>
        </div>

        {#if deliveryNotes.trim()}
          <p class="text-[12px] text-white/85 bg-white/10 rounded-xl px-3 py-2">
            Indicaciones enviadas: “{deliveryNotes.trim()}”
          </p>
        {/if}

        <div class="w-full h-1.5 bg-white/16 rounded-full overflow-hidden">
          <div class="h-full bg-gradient-to-r from-[#CC4F1C] to-[#F5925B] rounded-full animate-ride-progress"></div>
        </div>

        <div class="flex items-center gap-2 pt-1">
          <button
            type="button"
            onclick={onOpenFullMap}
            class="flex-1 py-2 rounded-full bg-white text-[#111317] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#FDF2EA] transition-colors cursor-pointer"
          >
            <MapPin class="w-3.5 h-3.5 text-[#B33F11]" />
            Seguir en mapa
          </button>
          <button
            type="button"
            onclick={onCompleteRide}
            class="px-3.5 py-2 rounded-full bg-[#CC4F1C] text-white text-xs font-bold hover:bg-[#B33F11] transition-colors cursor-pointer"
          >
            Simular llegada
          </button>
          <button
            type="button"
            onclick={onCancelRide}
            title="Cancelar viaje"
            class="w-8 h-8 rounded-full bg-white/14 hover:bg-white/24 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X class="w-3.5 h-3.5" />
          </button>
          <a
            href="#contacto"
            onclick={(e) => e.preventDefault()}
            title="Llamar al chofer"
            class="w-8 h-8 rounded-full bg-white/14 hover:bg-white/24 flex items-center justify-center transition-colors"
          >
            <Phone class="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    {/if}
  </div>
</section>
