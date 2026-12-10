<script lang="ts">
  import { fade, fly } from 'svelte/transition';
  import {
    Snowflake,
    Gauge,
    Zap,
    Briefcase,
    Compass,
    Wifi,
    ShieldCheck,
    Star,
    MapPin,
    ArrowUpDown,
    Phone,
    CheckCircle2,
    X,
    Navigation,
    Clock,
    Footprints
  } from 'lucide-svelte';
  import {
    formatARS,
    type Landmark,
    type RideStatus,
    type Vehicle
  } from '$lib/data/picoTruncado';

  interface Props {
    vehicle: Vehicle;
    landmarks: Landmark[];
    origin: Landmark;
    destination: Landmark;
    onChangeOrigin: (lm: Landmark) => void;
    onChangeDestination: (lm: Landmark) => void;
    onSwapRoute: () => void;
    rideStatus: RideStatus;
    onBookRide: () => void;
    onCancelRide: () => void;
    onCompleteRide: () => void;
    onOpenFullMap: () => void;
    estimatedPrice: number;
    distanceKm: number;
  }

  let {
    vehicle,
    landmarks,
    origin,
    destination,
    onChangeOrigin,
    onChangeDestination,
    onSwapRoute,
    rideStatus,
    onBookRide,
    onCancelRide,
    onCompleteRide,
    onOpenFullMap,
    estimatedPrice,
    distanceKm
  }: Props = $props();

  const isApricot = $derived(vehicle.imageBg === 'blush');
  const driverInitials = $derived(
    vehicle.driver.name
      .split(' ')
      .map((n) => n[0])
      .join('')
  );

  function handleOriginSelect(event: Event) {
    const target = event.currentTarget as HTMLSelectElement;
    const found = landmarks.find((l) => l.id === target.value);
    if (found) onChangeOrigin(found);
  }

  function handleDestinationSelect(event: Event) {
    const target = event.currentTarget as HTMLSelectElement;
    const found = landmarks.find((l) => l.id === target.value);
    if (found) onChangeDestination(found);
  }
</script>

<div class="bg-white rounded-[32px] border border-[#EAE6E1] shadow-[0_14px_42px_rgba(17,19,23,0.06)] overflow-hidden flex flex-col">
  <!-- Top Hero Header — Silk Apricot (#FAF1EC) or Deep Carbon Obsidian (#111317) -->
  <div
    class={`relative pt-6 px-6 pb-4 transition-colors duration-300 overflow-hidden ${
      isApricot ? 'bg-[#FAF1EC] text-[#111317]' : 'bg-[#111317] text-white'
    }`}
  >
    {#if !isApricot}
      <div class="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#D95B26]/14 blur-2xl pointer-events-none"></div>
    {/if}

    <div class="flex items-start justify-between gap-3 relative z-10">
      <div>
        <span
          class={`inline-block text-[10px] font-bold uppercase tracking-[0.15em] px-2.5 py-1 rounded-full mb-2 ${
            isApricot
              ? 'bg-[#D95B26]/10 text-[#9E3A11]'
              : 'bg-[#F08048]/15 text-[#F49A6A] border border-[#F08048]/20'
          }`}
        >
          {vehicle.categoryLabel}
        </span>
        <h2 class="text-[24px] font-bold tracking-tight leading-tight">
          {vehicle.name}
        </h2>
        <div
          class={`flex items-center gap-3.5 mt-1.5 text-xs font-medium ${
            isApricot ? 'text-[#665C55]' : 'text-white/68'
          }`}
        >
          <span class="inline-flex items-center gap-1 tabular-nums">
            <Navigation class="w-3.5 h-3.5" />
            {vehicle.distanceMeters < 1000
              ? `${vehicle.distanceMeters} m`
              : `${(vehicle.distanceMeters / 1000).toFixed(1)} km`}
          </span>
          <span class="inline-flex items-center gap-1 tabular-nums">
            <Footprints class="w-3.5 h-3.5" />
            {vehicle.etaMinutes} min
          </span>
          <span class="inline-flex items-center gap-1 tabular-nums">
            <Star class="w-3.5 h-3.5 fill-[#F08048] text-[#F08048]" />
            {vehicle.driver.rating.toFixed(2)}
          </span>
        </div>
      </div>

      <div
        class={`px-2.5 py-1 rounded-xl text-[11px] font-semibold tracking-wide ${
          isApricot
            ? 'bg-white text-[#111317] shadow-xs border border-[#EFE3DB]'
            : 'bg-white/[0.08] text-white/90 border border-white/[0.08]'
        }`}
      >
        {vehicle.driver.plate}
      </div>
    </div>

    <!-- Vehicle Studio Image with seamless radial edge feathering -->
    {#key vehicle.id}
      <div
        in:fly={{ x: 16, duration: 300 }}
        class="relative -mx-2 mt-2 mb-1 flex items-center justify-center overflow-hidden"
      >
        <img
          src={vehicle.image}
          alt={vehicle.name}
          style="-webkit-mask-image: radial-gradient(ellipse 68% 66% at 50% 52%, black 48%, transparent 94%); mask-image: radial-gradient(ellipse 68% 66% at 50% 52%, black 48%, transparent 94%);"
          class="w-full max-h-[176px] object-contain scale-110 select-none"
        />
      </div>
    {/key}
  </div>

  <!-- White Lower Details Section -->
  <div class="p-6 flex-1 flex flex-col gap-5 bg-white">
    <!-- Route Picker -->
    <div class="bg-[#FAF8F6] rounded-[22px] p-3.5 border border-[#EFEAE4] relative">
      <div class="flex items-center gap-3">
        <div class="flex flex-col items-center gap-1 py-1">
          <span class="w-2.5 h-2.5 rounded-full bg-[#111317]"></span>
          <span class="w-0.5 h-6 bg-gradient-to-b from-[#111317]/30 to-[#D95B26]/65 rounded-full"></span>
          <span class="w-2.5 h-2.5 rounded-full border-2 border-[#D95B26] bg-white"></span>
        </div>

        <div class="flex-1 min-w-0 space-y-2.5">
          <div>
            <label
              for="origin-select"
              class="block text-[10px] font-semibold uppercase tracking-wider text-[#8C837A]"
            >
              Punto de partida
            </label>
            <select
              id="origin-select"
              value={origin.id}
              disabled={rideStatus !== 'idle'}
              onchange={handleOriginSelect}
              class="w-full bg-transparent text-[13px] font-semibold text-[#111317] focus:outline-none cursor-pointer disabled:opacity-70 truncate"
            >
              {#each landmarks as l (l.id)}
                <option value={l.id}>{l.name}</option>
              {/each}
            </select>
          </div>

          <div class="h-px bg-[#EAE4DD]"></div>

          <div>
            <label
              for="destination-select"
              class="block text-[10px] font-semibold uppercase tracking-wider text-[#8C837A]"
            >
              Destino en Pico Truncado
            </label>
            <select
              id="destination-select"
              value={destination.id}
              disabled={rideStatus !== 'idle'}
              onchange={handleDestinationSelect}
              class="w-full bg-transparent text-[13px] font-semibold text-[#111317] focus:outline-none cursor-pointer disabled:opacity-70 truncate"
            >
              {#each landmarks as l (l.id)}
                <option value={l.id}>{l.name}</option>
              {/each}
            </select>
          </div>
        </div>

        <button
          type="button"
          disabled={rideStatus !== 'idle'}
          onclick={onSwapRoute}
          title="Invertir origen y destino"
          class="w-8 h-8 rounded-full bg-white border border-[#E8E2DC] flex items-center justify-center text-[#111317] hover:bg-[#D95B26] hover:border-[#D95B26] hover:text-white transition-colors shrink-0 disabled:opacity-40 cursor-pointer"
        >
          <ArrowUpDown class="w-3.5 h-3.5" />
        </button>
      </div>
    </div>

    <!-- Features Section -->
    <div>
      <div class="flex items-center justify-between mb-2.5">
        <h3 class="text-[14px] font-bold text-[#111317]">Características</h3>
        <span class="text-[11px] font-medium text-[#867E76] tabular-nums">
          {distanceKm.toFixed(1)} km estimados
        </span>
      </div>
      <div class="grid grid-cols-3 gap-2.5">
        {#each vehicle.features as feat, idx (idx)}
          <div
            class="group rounded-[18px] border border-[#ECE7E1] bg-white p-3 hover:border-[#F2C3A7] hover:bg-[#FFFCFA] transition-all flex flex-col justify-between min-h-[96px]"
          >
            <div class="w-8 h-8 rounded-xl bg-[#FDF3ED] flex items-center justify-center mb-2.5 group-hover:bg-[#FAE4D7] transition-colors">
              {#if feat.icon === 'climate'}
                <Snowflake class="w-4 h-4 text-[#C04A19]" />
              {:else if feat.icon === 'speed'}
                <Gauge class="w-4 h-4 text-[#C04A19]" />
              {:else if feat.icon === 'electric'}
                <Zap class="w-4 h-4 text-[#C04A19]" />
              {:else if feat.icon === 'trunk'}
                <Briefcase class="w-4 h-4 text-[#C04A19]" />
              {:else if feat.icon === 'awd'}
                <Compass class="w-4 h-4 text-[#C04A19]" />
              {:else if feat.icon === 'wifi'}
                <Wifi class="w-4 h-4 text-[#C04A19]" />
              {:else}
                <ShieldCheck class="w-4 h-4 text-[#C04A19]" />
              {/if}
            </div>
            <div>
              <p class="text-[12px] font-bold text-[#111317] leading-snug">
                {feat.title}
              </p>
              <p class="text-[10.5px] text-[#837B73] leading-tight mt-0.5">
                {feat.subtitle}
              </p>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <!-- Verified Local Driver Strip -->
    <div class="flex items-center justify-between px-3.5 py-2.5 rounded-[18px] bg-[#FAF8F6] border border-[#EFEAE4]">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-full bg-[#111317] text-white flex items-center justify-center text-xs font-bold tracking-tight ring-2 ring-[#D95B26]/20">
          {driverInitials}
        </div>
        <div>
          <p class="text-[13px] font-bold text-[#111317] leading-tight">
            {vehicle.driver.name}
          </p>
          <p class="text-[11px] text-[#837B73]">
            Chofer verificado · {vehicle.driver.trips} viajes locales
          </p>
        </div>
      </div>
      <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9E3A11] bg-[#FDF3ED] border border-[#F4C5AA]/60 px-2.5 py-1 rounded-full">
        <ShieldCheck class="w-3.5 h-3.5 text-[#D95B26]" />
        Activo
      </span>
    </div>

    <!-- Live Booking Status or Primary Price + Signature Burnt Mandarin CTA -->
    {#if rideStatus === 'idle'}
      <div
        in:fade={{ duration: 180 }}
        class="mt-auto pt-3 flex items-center justify-between gap-4 border-t border-[#F0ECE7]"
      >
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-wider text-[#8C837A]">
            Tarifa estimada
          </p>
          <div class="flex items-baseline gap-1">
            <span class="text-[26px] font-extrabold tracking-tight text-[#111317] tabular-nums">
              {formatARS(estimatedPrice)}
            </span>
            <span class="text-xs font-medium text-[#867E76]">/ viaje</span>
          </div>
        </div>

        <button
          type="button"
          onclick={onBookRide}
          class="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#DF622C] to-[#C04A19] text-white text-[14px] font-semibold shadow-[0_10px_24px_rgba(217,91,38,0.28)] hover:from-[#D95B26] hover:to-[#AD4013] hover:scale-[1.02] active:scale-[0.97] transition-all cursor-pointer"
        >
          Pedir Ahora
        </button>
      </div>
    {:else if rideStatus === 'searching'}
      <div
        in:fly={{ y: 6, duration: 200 }}
        class="mt-auto rounded-[22px] bg-[#111317] text-white p-4 flex items-center justify-between gap-3 border border-white/[0.08]"
      >
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-full border-2 border-white/20 border-t-[#F08048] animate-spin shrink-0"></div>
          <div>
            <p class="text-[13px] font-bold">Confirmando en Pico Truncado...</p>
            <p class="text-[11px] text-white/65">Notificando a {vehicle.driver.name}</p>
          </div>
        </div>
        <button
          type="button"
          onclick={onCancelRide}
          class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
          title="Cancelar solicitud"
        >
          <X class="w-4 h-4" />
        </button>
      </div>
    {:else if rideStatus === 'completed'}
      <div
        in:fade={{ duration: 200 }}
        class="mt-auto rounded-[22px] bg-[#FDF3ED] border border-[#F4C5AA] p-4 flex items-center justify-between gap-3"
      >
        <div class="flex items-center gap-3">
          <CheckCircle2 class="w-7 h-7 text-[#D95B26] shrink-0" />
          <div>
            <p class="text-[13px] font-bold text-[#111317]">¡Viaje finalizado con éxito!</p>
            <p class="text-[11px] text-[#7D4A32]">
              Se registró {formatARS(estimatedPrice)} en tu historial.
            </p>
          </div>
        </div>
        <button
          type="button"
          onclick={onCancelRide}
          class="px-4 py-1.5 rounded-full bg-[#111317] text-white text-xs font-semibold hover:bg-[#D95B26] transition-colors cursor-pointer"
        >
          Listo
        </button>
      </div>
    {:else}
      <div
        in:fly={{ y: 8, duration: 220 }}
        class="mt-auto rounded-[22px] bg-[#111317] text-white p-4 space-y-3 border border-white/[0.08]"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-[#F08048] animate-pulse"></span>
            <span class="text-[12px] font-bold">{vehicle.driver.name} está en camino</span>
          </div>
          <span class="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#F08048]/18 text-[#F5A173] px-2.5 py-1 rounded-full tabular-nums">
            <Clock class="w-3 h-3" />
            {vehicle.etaMinutes} min
          </span>
        </div>

        <div class="w-full h-1.5 bg-white/12 rounded-full overflow-hidden">
          <div class="h-full bg-gradient-to-r from-[#D95B26] to-[#F08048] rounded-full animate-ride-progress"></div>
        </div>

        <div class="flex items-center gap-2 pt-1">
          <button
            type="button"
            onclick={onOpenFullMap}
            class="flex-1 py-2 rounded-full bg-white text-[#111317] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#FAF1EC] transition-colors cursor-pointer"
          >
            <MapPin class="w-3.5 h-3.5 text-[#D95B26]" />
            Seguir en mapa
          </button>
          <button
            type="button"
            onclick={onCompleteRide}
            class="px-3.5 py-2 rounded-full bg-[#D95B26] text-white text-xs font-semibold hover:bg-[#C04A19] transition-colors cursor-pointer"
          >
            Simular llegada
          </button>
          <button
            type="button"
            onclick={onCancelRide}
            title="Cancelar viaje"
            class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X class="w-3.5 h-3.5" />
          </button>
          <a
            href="#contacto"
            onclick={(e) => e.preventDefault()}
            title="Llamar al chofer"
            class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <Phone class="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    {/if}
  </div>
</div>
