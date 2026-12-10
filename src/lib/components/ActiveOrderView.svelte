<script lang="ts">
  import { fade, fly } from 'svelte/transition';
  import {
    ArrowLeft,
    Bike,
    Car,
    CheckCircle2,
    Clock,
    MapPin,
    MessageSquareText,
    Phone,
    ShieldCheck,
    Sparkles,
    Star,
    XCircle
  } from 'lucide-svelte';
  import {
    formatARS,
    type Landmark,
    type RideStatus,
    type Vehicle
  } from '$lib/data/picoTruncado';
  import type { RideVehicleType } from './QuickRideRequestCard.svelte';
  import PicoTruncadoMap from './PicoTruncadoMap.svelte';

  interface Props {
    landmarks: Landmark[];
    vehicles: Vehicle[];
    selectedVehicle: Vehicle;
    origin: Landmark;
    destination: Landmark;
    vehicleType: RideVehicleType;
    vehicleTypeLabel: string;
    deliveryNotes: string;
    rideStatus: RideStatus;
    estimatedPrice: number;
    distanceKm: number;
    etaMinutes: number;
    activePayment: string;
    onBack: () => void;
    onCompleteRide: () => void;
    onCancelRide: () => void;
  }

  let {
    landmarks,
    vehicles,
    selectedVehicle,
    origin,
    destination,
    vehicleType,
    vehicleTypeLabel,
    deliveryNotes,
    rideStatus,
    estimatedPrice,
    distanceKm,
    etaMinutes,
    activePayment,
    onBack,
    onCompleteRide,
    onCancelRide
  }: Props = $props();

  const isSearching = $derived(rideStatus === 'searching');
  const driverInitials = $derived(
    selectedVehicle.driver.name
      .split(' ')
      .map((n) => n[0])
      .join('')
  );
</script>

<div in:fly={{ y: 12, duration: 240 }} class="space-y-6">
  <!-- Top Bar for Active Order (No link in global top nav) -->
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div class="flex items-center gap-3">
      <button
        type="button"
        onclick={onBack}
        class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#D8D1C8] text-[13px] font-bold text-[#111317] hover:border-[#CC4F1C] hover:text-[#9A330B] transition-colors shadow-2xs cursor-pointer"
      >
        <ArrowLeft class="w-4 h-4" />
        Volver
      </button>

      <div>
        <span class="block text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#9A330B]">
          SEGUIMIENTO EN VIVO · PICO TRUNCADO
        </span>
        <h1 class="text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[#111317] leading-tight">
          Pedido Activo
        </h1>
      </div>
    </div>

    <div
      class={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[12.5px] font-bold border shadow-2xs ${
        isSearching
          ? 'bg-[#FDF2EA] border-[#EBB897] text-[#9A330B]'
          : 'bg-[#111317] border-white/15 text-white'
      }`}
    >
      {#if isSearching}
        <span class="w-3.5 h-3.5 rounded-full border-2 border-[#CC4F1C]/30 border-t-[#CC4F1C] animate-spin"></span>
        <span>Buscando unidad cercana...</span>
      {:else}
        <span class="w-2 h-2 rounded-full bg-[#F5925B] animate-pulse"></span>
        <span>En camino · Llega en {etaMinutes} min</span>
      {/if}
    </div>
  </div>

  <!-- Main 2-Column Tracking Layout -->
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
    <!-- Left Column: Live Map & Stepper Timeline -->
    <div class="lg:col-span-7 space-y-5">
      <!-- Live Map Container -->
      <div class="bg-white rounded-[32px] border border-[#DED8D0] shadow-[0_14px_40px_rgba(17,19,23,0.07)] p-4 space-y-3">
        <div class="flex items-center justify-between px-2">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-[#CC4F1C] animate-pulse"></span>
            <span class="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#9A330B]">
              Recorrido en tiempo real
            </span>
          </div>
          <span class="text-[12.5px] font-bold text-[#3D3833] tabular-nums">
            {distanceKm.toFixed(1)} km · ~{etaMinutes} min
          </span>
        </div>

        <div class="relative h-[320px] sm:h-[360px] rounded-[24px] overflow-hidden border border-[#DED8D0]">
          <PicoTruncadoMap
            {vehicles}
            {selectedVehicle}
            {landmarks}
            {origin}
            {destination}
            mode="preview"
            {rideStatus}
          />

          <div class="absolute bottom-3 left-3 z-30 bg-[#111317] text-white px-3.5 py-2 rounded-full text-[12px] font-semibold border border-white/15 flex items-center gap-2 shadow-md">
            <MapPin class="w-3.5 h-3.5 text-[#F5925B]" />
            <span>{origin.shortName} → {destination.shortName}</span>
          </div>
        </div>
      </div>

      <!-- Progress Timeline Card -->
      <div class="bg-white rounded-[30px] border border-[#DED8D0] shadow-[0_10px_30px_rgba(17,19,23,0.05)] p-6 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-[15px] font-extrabold text-[#111317]">Estado del pedido</h2>
          <span class="text-[12px] font-bold text-[#9A330B]">
            {isSearching ? 'Paso 1 de 3' : 'Paso 2 de 3'}
          </span>
        </div>

        <div class="w-full h-2 bg-[#ECE6DF] rounded-full overflow-hidden">
          <div
            class={`h-full bg-gradient-to-r from-[#CC4F1C] to-[#F5925B] rounded-full transition-all duration-700 ${
              isSearching ? 'w-1/3' : 'w-3/4'
            }`}
          ></div>
        </div>

        <div class="grid grid-cols-3 gap-3 pt-1">
          <div class="rounded-[18px] bg-[#FDF2EA] border border-[#EBB897] p-3">
            <p class="text-[11px] font-bold text-[#9A330B] uppercase tracking-wider">1. Pedido</p>
            <p class="text-[12.5px] font-bold text-[#111317] mt-0.5">Confirmado</p>
          </div>
          <div
            class={`rounded-[18px] border p-3 transition-colors ${
              !isSearching
                ? 'bg-[#FDF2EA] border-[#CC4F1C]'
                : 'bg-[#F7F4F0] border-[#DCD5CC]'
            }`}
          >
            <p
              class={`text-[11px] font-bold uppercase tracking-wider ${
                !isSearching ? 'text-[#9A330B]' : 'text-[#554F49]'
              }`}
            >
              2. Traslado
            </p>
            <p class="text-[12.5px] font-bold text-[#111317] mt-0.5">
              {isSearching ? 'Asignando...' : 'En camino'}
            </p>
          </div>
          <div class="rounded-[18px] bg-[#F7F4F0] border border-[#DCD5CC] p-3">
            <p class="text-[11px] font-bold text-[#554F49] uppercase tracking-wider">3. Llegada</p>
            <p class="text-[12.5px] font-bold text-[#4B4640] mt-0.5">Pendiente</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Column: Assigned Driver, Details & Actions -->
    <div class="lg:col-span-5 space-y-5">
      <!-- Obsidian Assigned Driver / Unit Card -->
      <div class="rounded-[32px] bg-[#111317] text-white p-6 border border-white/12 shadow-[0_18px_44px_rgba(17,19,23,0.22)] relative overflow-hidden space-y-5">
        <div class="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-[#CC4F1C]/22 blur-2xl pointer-events-none"></div>

        <div class="flex items-center justify-between gap-3 relative z-10">
          <div class="flex items-center gap-2.5">
            <div class="w-11 h-11 rounded-2xl bg-[#CC4F1C] text-white flex items-center justify-center shadow-sm">
              {#if vehicleType === 'cercano'}
                <Sparkles class="w-5 h-5" />
              {:else if vehicleType === 'auto'}
                <Car class="w-5 h-5" />
              {:else if vehicleType === 'moto'}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="w-5 h-5"
                >
                  <circle cx="5.5" cy="17.5" r="3" />
                  <circle cx="18.5" cy="17.5" r="3" />
                  <path d="M15 6h3l2 5-3 3h-5l-2-4H6" />
                  <path d="M12 14l2-4" />
                </svg>
              {:else}
                <Bike class="w-5 h-5" />
              {/if}
            </div>
            <div>
              <span class="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F5925B]">
                MODALIDAD SOLICITADA
              </span>
              <p class="text-[18px] font-extrabold text-white leading-tight">{vehicleTypeLabel}</p>
            </div>
          </div>

          <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/12 text-white text-[12px] font-bold tabular-nums">
            <Clock class="w-3.5 h-3.5 text-[#F5925B]" />
            {etaMinutes} min
          </span>
        </div>

        {#if isSearching}
          <div
            in:fade={{ duration: 180 }}
            class="rounded-[22px] bg-white/[0.07] border border-white/10 p-4 flex items-center gap-3.5 relative z-10"
          >
            <div class="w-10 h-10 rounded-full border-2 border-white/25 border-t-[#F5925B] animate-spin shrink-0"></div>
            <div>
              <p class="text-[14px] font-bold text-white">Conectando con la unidad más cercana</p>
              <p class="text-[12px] text-white/75 mt-0.5">
                Confirmando disponibilidad en Pico Truncado...
              </p>
            </div>
          </div>
        {:else}
          <div
            in:fade={{ duration: 220 }}
            class="rounded-[22px] bg-white/[0.08] border border-white/12 p-4 flex items-center justify-between gap-3 relative z-10"
          >
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-11 h-11 rounded-full bg-white text-[#111317] flex items-center justify-center text-sm font-extrabold shrink-0">
                {driverInitials}
              </div>
              <div class="min-w-0">
                <p class="text-[14.5px] font-bold text-white truncate">
                  {selectedVehicle.driver.name}
                </p>
                <p class="text-[12px] text-white/78 flex items-center gap-2 mt-0.5">
                  <span class="inline-flex items-center gap-1 font-bold text-[#FBB086]">
                    <Star class="w-3.5 h-3.5 fill-[#F5925B] text-[#F5925B]" />
                    {selectedVehicle.driver.rating.toFixed(2)}
                  </span>
                  <span>·</span>
                  <span>Patente {selectedVehicle.driver.plate}</span>
                </p>
              </div>
            </div>

            <a
              href="#llamar"
              onclick={(e) => e.preventDefault()}
              title="Llamar al conductor"
              class="w-10 h-10 rounded-full bg-[#CC4F1C] hover:bg-[#B33F11] text-white flex items-center justify-center shrink-0 transition-colors"
            >
              <Phone class="w-4 h-4" />
            </a>
          </div>
        {/if}

        <div class="flex items-center justify-between text-[12px] text-white/78 pt-1 relative z-10">
          <span class="inline-flex items-center gap-1.5 font-semibold">
            <ShieldCheck class="w-4 h-4 text-[#F5925B]" />
            Viaje monitoreado 24/7
          </span>
          <span class="font-bold text-white">{activePayment}</span>
        </div>
      </div>

      <!-- Trip Summary, Delivery Notes & Action Controls -->
      <div class="bg-white rounded-[32px] border border-[#DED8D0] shadow-[0_14px_40px_rgba(17,19,23,0.06)] p-6 space-y-5">
        <div class="space-y-3">
          <h3 class="text-[15px] font-extrabold text-[#111317]">Detalle del recorrido</h3>

          <div class="rounded-[20px] bg-[#F7F4F0] border border-[#DCD5CC] p-4 flex items-center gap-3.5">
            <div class="flex flex-col items-center gap-1">
              <span class="w-2.5 h-2.5 rounded-full bg-[#111317]"></span>
              <span class="w-0.5 h-7 bg-gradient-to-b from-[#111317]/45 to-[#CC4F1C] rounded-full"></span>
              <span class="w-2.5 h-2.5 rounded-full border-2 border-[#CC4F1C] bg-white"></span>
            </div>
            <div class="space-y-2.5 min-w-0 flex-1">
              <div>
                <p class="text-[10.5px] font-bold uppercase tracking-wider text-[#554F49]">Origen</p>
                <p class="text-[13.5px] font-bold text-[#111317] truncate">{origin.name}</p>
              </div>
              <div class="h-px bg-[#DDD6CD]"></div>
              <div>
                <p class="text-[10.5px] font-bold uppercase tracking-wider text-[#554F49]">Destino</p>
                <p class="text-[13.5px] font-bold text-[#111317] truncate">{destination.name}</p>
              </div>
            </div>
          </div>

          {#if deliveryNotes.trim()}
            <div class="rounded-[18px] bg-[#FDF5F0] border border-[#E5CEBF] p-3.5 flex items-start gap-2.5">
              <MessageSquareText class="w-4 h-4 text-[#B33F11] shrink-0 mt-0.5" />
              <div>
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#9A330B]">
                  Indicaciones enviadas
                </p>
                <p class="text-[13px] font-medium text-[#3D332D] mt-0.5">
                  {deliveryNotes.trim()}
                </p>
              </div>
            </div>
          {/if}
        </div>

        <div class="pt-4 border-t border-[#EAE4DC] flex items-center justify-between">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-wider text-[#554F49]">
              Tarifa acordada
            </p>
            <p class="text-[26px] font-extrabold text-[#111317] tabular-nums leading-tight">
              {formatARS(estimatedPrice)}
            </p>
          </div>
          <span class="text-[12px] font-bold text-[#4B4640] bg-[#F7F4F0] border border-[#DCD5CC] px-3 py-1.5 rounded-full">
            {distanceKm.toFixed(1)} km
          </span>
        </div>

        <!-- Primary Controls: Complete / Cancel -->
        <div class="space-y-2.5 pt-1">
          <button
            type="button"
            onclick={onCompleteRide}
            class="w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-[#CC4F1C] to-[#B33F11] text-white text-[14px] font-bold shadow-[0_10px_24px_rgba(179,63,17,0.28)] hover:from-[#B33F11] hover:to-[#9A330B] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <CheckCircle2 class="w-4 h-4" />
            Finalizar viaje (simular llegada)
          </button>

          <button
            type="button"
            onclick={onCancelRide}
            class="w-full py-3 px-5 rounded-full bg-[#F7F4F0] border border-[#D4CCC2] text-[#3D3833] hover:bg-[#111317] hover:text-white hover:border-[#111317] text-[13px] font-bold transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <XCircle class="w-4 h-4" />
            Cancelar pedido
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
