<script lang="ts">
  import { draw, fly } from 'svelte/transition';
  import { Navigation, Footprints, MapPin } from 'lucide-svelte';
  import type { Landmark, RideStatus, Vehicle } from '$lib/data/picoTruncado';

  interface Props {
    vehicles: Vehicle[];
    selectedVehicle: Vehicle;
    onSelectVehicle?: (vehicle: Vehicle) => void;
    landmarks: Landmark[];
    origin: Landmark;
    destination: Landmark;
    onSelectDestination?: (landmark: Landmark) => void;
    mode: 'mini' | 'preview' | 'full';
    rideStatus?: RideStatus;
    onExpandClick?: () => void;
  }

  let {
    vehicles,
    selectedVehicle,
    onSelectVehicle,
    landmarks,
    origin,
    destination,
    onSelectDestination,
    mode,
    rideStatus = 'idle',
    onExpandClick
  }: Props = $props();

  const isMini = $derived(mode === 'mini');
  const isPreview = $derived(mode === 'preview');
  const visibleLandmarks = $derived(
    isPreview ? landmarks.filter((lm) => lm.id === origin.id || lm.id === destination.id) : landmarks
  );
  const midX = $derived((origin.x + destination.x) / 2);
  const routePath = $derived(
    `M ${origin.x} ${origin.y} L ${midX} ${origin.y} L ${midX} ${destination.y} L ${destination.x} ${destination.y}`
  );
  const pillX = $derived(Math.min(Math.max((origin.x + destination.x) / 2, 18), 82));
  const pillY = $derived(
    Math.min(Math.max(Math.min(origin.y, destination.y) - (isMini ? 4 : 6), 14), 72)
  );
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  onclick={() => isMini && onExpandClick?.()}
  class={`relative w-full h-full overflow-hidden select-none bg-[#ECEAE6] ${
    isMini
      ? 'rounded-[24px] cursor-pointer group border border-[#E5E0DA]'
      : 'rounded-[30px] border border-[#E5E0DA]'
  }`}
>
  <!-- Warm architectural stone-and-white vector map of Pico Truncado -->
  <svg
    viewBox="0 0 100 100"
    preserveAspectRatio="xMidYMid slice"
    class="absolute inset-0 w-full h-full"
  >
    <rect x="0" y="0" width="100" height="100" fill="#EAE7E2" />
    <!-- Plaza San Martín soft architectural park block -->
    <rect x="44" y="44" width="8" height="8" rx="1.5" fill="#DCE4DB" />
    <!-- Industrial / YPF north-east zone -->
    <polygon points="72,6 98,6 98,32 76,34" fill="#E2DDD6" />
    <!-- Parque Eólico south zone -->
    <polygon points="44,74 72,74 75,96 42,96" fill="#E3DFD9" />

    <!-- Secondary crisp white grid streets -->
    <g stroke="#FFFFFF" stroke-width={isMini ? '1.35' : '0.85'} stroke-linecap="round">
      <line x1="0" y1="16" x2="100" y2="16" />
      <line x1="0" y1="28" x2="100" y2="28" />
      <line x1="0" y1="40" x2="100" y2="40" />
      <line x1="0" y1="54" x2="100" y2="54" />
      <line x1="0" y1="68" x2="100" y2="68" />
      <line x1="0" y1="84" x2="100" y2="84" />

      <line x1="14" y1="0" x2="14" y2="100" />
      <line x1="28" y1="0" x2="28" y2="100" />
      <line x1="42" y1="0" x2="42" y2="100" />
      <line x1="56" y1="0" x2="56" y2="100" />
      <line x1="70" y1="0" x2="70" y2="100" />
      <line x1="84" y1="0" x2="84" y2="100" />
    </g>

    <!-- Major Pico Truncado Avenues & Provincial Routes -->
    <g stroke="#FFFFFF" stroke-width={isMini ? '2.8' : '1.9'} stroke-linecap="round">
      <line x1="0" y1="48" x2="100" y2="48" />
      <line x1="48" y1="0" x2="48" y2="100" />
      <path d="M 48 48 L 70 60 L 100 66" fill="none" />
      <path d="M 60 0 L 76 26 L 94 48 L 100 56" fill="none" />
      <path d="M 0 74 L 34 62 L 48 68 L 62 100" fill="none" />
    </g>

    <!-- Street labels (Full & Preview modes — crisp readable warm charcoal) -->
    {#if !isMini}
      <g
        fill="#5A534B"
        font-size="2.15"
        font-weight="700"
        letter-spacing="0.06em"
        class="uppercase"
      >
        <text x="5" y="46.2">AV. SAN MARTÍN</text>
        <text x="50" y="18">AV. GDOR. GREGORES</text>
        <text x="76" y="33" transform="rotate(48 76 33)">RUTA PROV. 12</text>
        <text x="7" y="70" transform="rotate(-18 7 70)">RUTA PROV. 43</text>
        <text x="68" y="65">AV. 20 DE NOVIEMBRE</text>
      </g>
    {/if}

    <!-- Soft orange route halo + white casing + Burnt Mandarin active route polyline -->
    {#key `${origin.id}-${destination.id}`}
      <path
        in:draw={{ duration: 700 }}
        d={routePath}
        fill="none"
        stroke="#CC4F1C"
        stroke-opacity="0.22"
        stroke-width={isMini ? '4.4' : '2.8'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        in:draw={{ duration: 700 }}
        d={routePath}
        fill="none"
        stroke="#FFFFFF"
        stroke-width={isMini ? '2.5' : '1.75'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        in:draw={{ duration: 700 }}
        d={routePath}
        fill="none"
        stroke="#CC4F1C"
        stroke-width={isMini ? '1.65' : '1.15'}
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-dasharray={rideStatus === 'searching' ? '2 2' : 'none'}
      />
    {/key}

    <!-- Selected Vehicle -> Origin approach dashed line -->
    <line
      x1={selectedVehicle.mapPos.x}
      y1={selectedVehicle.mapPos.y}
      x2={origin.x}
      y2={origin.y}
      stroke="#111317"
      stroke-width={isMini ? '0.9' : '0.6'}
      stroke-dasharray="1.5 1.5"
      stroke-opacity="0.45"
    />

    <!-- Origin warm amber halo + obsidian core -->
    <circle
      cx={origin.x}
      cy={origin.y}
      r={isMini ? '5' : '3.2'}
      fill="#D95B26"
      fill-opacity="0.18"
    />
    <circle
      cx={origin.x}
      cy={origin.y}
      r={isMini ? '2.1' : '1.35'}
      fill="#111317"
      stroke="#FFFFFF"
      stroke-width={isMini ? '0.9' : '0.55'}
    />

    <!-- Destination crisp burnt-mandarin ring dot -->
    <circle
      cx={destination.x}
      cy={destination.y}
      r={isMini ? '2.2' : '1.45'}
      fill="#FFFFFF"
      stroke="#D95B26"
      stroke-width={isMini ? '1.15' : '0.8'}
    />
  </svg>

  <!-- Mini mode directional cursor & subtle hover badge -->
  {#if isMini}
    <div
      style={`left: ${origin.x}%; top: ${origin.y}%;`}
      class="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
    >
      <div class="w-7 h-7 rounded-full bg-white shadow-md ring-2 ring-[#D95B26]/20 flex items-center justify-center">
        <Navigation class="w-3.5 h-3.5 text-[#D95B26] fill-[#D95B26] -rotate-12" />
      </div>
    </div>

    <div class="absolute top-3 left-3 bg-white/92 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#111317] shadow-xs flex items-center gap-1.5 border border-[#EAE6E1]">
      <span class="w-1.5 h-1.5 rounded-full bg-[#D95B26] animate-pulse"></span>
      Pico Truncado
    </div>

    <div class="absolute bottom-3 right-3 bg-[#111317] group-hover:bg-[#D95B26] text-white px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors shadow-sm">
      Ver mapa →
    </div>
  {:else}
    <!-- Full & Preview mode interactive markers -->
    {#each visibleLandmarks as lm (lm.id)}
      {@const isOrigin = lm.id === origin.id}
      {@const isDest = lm.id === destination.id}
      <button
        type="button"
        onclick={() => onSelectDestination?.(lm)}
        style={`left: ${lm.x}%; top: ${lm.y}%;`}
        class={`absolute -translate-x-1/2 -translate-y-[150%] z-10 group flex flex-col items-center transition-transform hover:scale-105 cursor-pointer ${
          isOrigin || isDest ? 'z-20' : ''
        }`}
      >
        <span
          class={`px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm whitespace-nowrap flex items-center gap-1 transition-all ${
            isOrigin
              ? 'bg-[#111317] text-white ring-2 ring-white'
              : isDest
                ? 'bg-white text-[#111317] ring-2 ring-[#CC4F1C]'
                : 'bg-white text-[#3D3833] hover:text-[#111317] border border-[#D4CCC2]'
          }`}
        >
          <MapPin
            class={`w-3 h-3 ${isDest ? 'text-[#CC4F1C]' : isOrigin ? 'text-[#F5925B]' : ''}`}
          />
          {lm.shortName}
        </span>
      </button>
    {/each}

    <!-- Nearby interactive vehicle badges (Full map only, keeps inline preview ultra-clean) -->
    {#if !isPreview}
      {#each vehicles as v (v.id)}
        {@const isSelected = v.id === selectedVehicle.id}
        {@const leftPos = rideStatus === 'en_route' && isSelected ? (v.mapPos.x + origin.x) / 2 : v.mapPos.x}
        {@const topPos = rideStatus === 'en_route' && isSelected ? (v.mapPos.y + origin.y) / 2 : v.mapPos.y}
        <button
          type="button"
          onclick={() => onSelectVehicle?.(v)}
          style={`left: ${leftPos}%; top: ${topPos}%;`}
          class={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full shadow-md transition-all duration-[1600ms] ease-in-out cursor-pointer ${
            isSelected
              ? 'bg-[#111317] text-white scale-110 ring-4 ring-[#D95B26]/28'
              : 'bg-white text-[#111317] hover:scale-105 border border-[#E5E0DA]'
          }`}
        >
          <span
            class={`w-2 h-2 rounded-full ${
              isSelected ? 'bg-[#F08048] animate-pulse' : 'bg-[#D95B26]/70'
            }`}
          ></span>
          <span class="text-[11px] font-bold tabular-nums">{v.etaMinutes}m</span>
        </button>
      {/each}
    {/if}

    <!-- Signature floating obsidian + luminous orange ETA badge -->
    {#key `${origin.id}-${destination.id}-${selectedVehicle.id}`}
      <div
        in:fly={{ y: 6, duration: 240 }}
        style={`left: ${pillX}%; top: ${pillY}%;`}
        class="absolute -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
      >
        <div class="bg-[#111317] text-white px-3.5 py-2 rounded-2xl shadow-xl border border-white/10 flex flex-col items-center min-w-[68px]">
          <Footprints class="w-3.5 h-3.5 mb-0.5 text-[#F08048]" />
          <span class="text-xs font-bold tabular-nums leading-none">
            {selectedVehicle.etaMinutes} min
          </span>
        </div>
      </div>
    {/key}
  {/if}
</div>
