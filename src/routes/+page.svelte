<script lang="ts">
  import { fade, fly, scale } from 'svelte/transition';
  import {
    Info,
    Bell,
    ArrowRight,
    Navigation,
    Footprints,
    Snowflake,
    Zap,
    Map as MapIcon,
    LayoutGrid,
    SlidersHorizontal,
    Wallet,
    Smartphone,
    Monitor,
    X,
    Wind,
    ShieldCheck,
    Clock,
    MoreHorizontal,
    Star
  } from 'lucide-svelte';
  import {
    INITIAL_NOTIFICATIONS,
    PICO_TRUNCADO_LANDMARKS,
    SAVED_ROUTES,
    TRIP_HISTORY,
    VEHICLES,
    formatARS,
    formatARSExact,
    type Landmark,
    type NotificationItem,
    type RideStatus,
    type SavedRouteOffer,
    type TripRecord,
    type Vehicle,
    type VehicleCategory
  } from '$lib/data/picoTruncado';
  import PicoTruncadoMap from '$lib/components/PicoTruncadoMap.svelte';
  import VehicleDetailSheet from '$lib/components/VehicleDetailSheet.svelte';
  import FleetFilterView from '$lib/components/FleetFilterView.svelte';
  import WalletHistoryView from '$lib/components/WalletHistoryView.svelte';

  type TabKey = 'inicio' | 'flota' | 'mapa' | 'billetera';

  let activeTab = $state<TabKey>('inicio');
  let mobilePreview = $state(false);

  // Core ride state: default right card to Porsche Taycan on obsidian for high-contrast architectural balance
  let selectedVehicle = $state<Vehicle>(VEHICLES[1]);
  let origin = $state<Landmark>(PICO_TRUNCADO_LANDMARKS[0]);
  let destination = $state<Landmark>(PICO_TRUNCADO_LANDMARKS[2]);
  let rideStatus = $state<RideStatus>('idle');

  // Wallet & history state
  let balance = $state(48650);
  let activePayment = $state('Saldo TruncadoGo');
  let trips = $state<TripRecord[]>([...TRIP_HISTORY]);

  // Filters state
  let selectedCategory = $state<VehicleCategory | 'all'>('all');
  let minPrice = $state(2500);
  let maxPrice = $state(5500);
  let selectedTags = $state<string[]>([]);

  // Overlays state
  let showInfoModal = $state(false);
  let showNotifPanel = $state(false);
  let notifications = $state<NotificationItem[]>([...INITIAL_NOTIFICATIONS]);

  const nearestVehicle = VEHICLES[0];
  const unreadCount = $derived(notifications.filter((n) => n.unread).length);

  const routeMetrics = $derived.by(() => {
    const dx = destination.x - origin.x;
    const dy = destination.y - origin.y;
    const euclidean = Math.sqrt(dx * dx + dy * dy);
    const km = Math.max(1.1, Number((euclidean * 0.11).toFixed(1)));
    const price =
      Math.round((selectedVehicle.priceTrip * 0.68 + km * selectedVehicle.pricePerKm * 0.45) / 100) *
      100;
    return { distanceKm: km, estimatedPrice: Math.max(price, 2400) };
  });

  const navItems: { id: TabKey; label: string }[] = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'flota', label: 'Explorar' },
    { id: 'mapa', label: 'Mapa' },
    { id: 'billetera', label: 'Billetera' }
  ];

  function handleBookRide() {
    rideStatus = 'searching';
    window.setTimeout(() => {
      if (rideStatus === 'searching') {
        rideStatus = 'en_route';
      }
    }, 1700);
  }

  function handleCompleteRide() {
    const newTrip: TripRecord = {
      id: `tr-${Date.now()}`,
      dateLabel: 'Hoy, recién finalizado',
      vehicleName: selectedVehicle.name,
      route: `${origin.shortName} → ${destination.shortName}`,
      duration: `${Math.max(5, Math.round(routeMetrics.distanceKm * 2.8))} min`,
      amount: routeMetrics.estimatedPrice,
      paymentMethod: activePayment
    };
    trips = [newTrip, ...trips];
    if (activePayment === 'Saldo TruncadoGo') {
      balance = Math.max(0, balance - routeMetrics.estimatedPrice);
    }
    rideStatus = 'completed';
  }

  function handleCancelRide() {
    rideStatus = 'idle';
  }

  function handleSwapRoute() {
    const prevOrigin = origin;
    origin = destination;
    destination = prevOrigin;
  }

  function handleApplySavedRoute(offer: SavedRouteOffer) {
    const foundOrigin = PICO_TRUNCADO_LANDMARKS.find((l) => l.id === offer.originId);
    const foundDest = PICO_TRUNCADO_LANDMARKS.find((l) => l.id === offer.destinationId);
    if (foundOrigin) origin = foundOrigin;
    if (foundDest) destination = foundDest;

    const matchingVehicle =
      VEHICLES.find((v) => v.category === offer.vehicleCategory) || VEHICLES[0];
    selectedVehicle = matchingVehicle;
    rideStatus = 'idle';
  }

  function handleToggleTag(tag: string) {
    selectedTags = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];
  }

  function handleResetFilters() {
    selectedCategory = 'all';
    minPrice = 2500;
    maxPrice = 5500;
    selectedTags = [];
  }

  function markAllRead() {
    notifications = notifications.map((n) => ({ ...n, unread: false }));
  }
</script>

<div class="min-h-screen bg-[#F6F5F3] text-[#111317] pb-16">
  <!-- Top Minimal Luxury Navigation Bar — White / Obsidian / Burnt Mandarin accents -->
  <header class="sticky top-0 z-40 bg-[#F6F5F3]/88 backdrop-blur-xl border-b border-[#E8E3DC]/90">
    <div class="max-w-[1280px] mx-auto px-4 sm:px-6 h-[74px] flex items-center justify-between gap-4">
      <!-- Brand Identity -->
      <div class="flex items-center gap-3">
        <button
          type="button"
          onclick={() => (activeTab = 'inicio')}
          class="flex items-center gap-2.5 cursor-pointer group"
        >
          <div class="w-10 h-10 rounded-[14px] bg-[#111317] text-white flex items-center justify-center shadow-[0_6px_18px_rgba(17,19,23,0.18)] ring-1 ring-[#D95B26]/25 group-hover:scale-105 transition-transform relative overflow-hidden">
            <span class="absolute -right-2 -top-2 w-5 h-5 rounded-full bg-[#D95B26]/35 blur-xs"></span>
            <Navigation class="w-4 h-4 text-[#F08048] fill-[#F08048] -rotate-12 relative z-10" />
          </div>
          <div class="text-left">
            <span class="block text-[16px] font-extrabold tracking-tight text-[#111317] leading-none">
              Truncado<span class="text-[#D95B26]">Go</span>
            </span>
            <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#837B73] mt-1">
              <span class="w-1.5 h-1.5 rounded-full bg-[#D95B26]"></span>
              Pico Truncado · SC
            </span>
          </div>
        </button>
      </div>

      <!-- Center Navigation Pills -->
      <nav class="hidden md:flex items-center bg-white p-1.5 rounded-full border border-[#EAE6E1] shadow-[0_4px_16px_rgba(17,19,23,0.04)]">
        {#each navItems as item (item.id)}
          {@const active = activeTab === item.id}
          <button
            type="button"
            onclick={() => (activeTab = item.id)}
            class={`relative px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
              active ? 'bg-[#111317] text-white shadow-xs' : 'text-[#5C554F] hover:text-[#111317]'
            }`}
          >
            <span class="relative z-10 flex items-center gap-2">
              <span class={active ? 'text-[#F08048]' : ''}>
                {#if item.id === 'inicio'}
                  <LayoutGrid class="w-4 h-4" />
                {:else if item.id === 'flota'}
                  <SlidersHorizontal class="w-4 h-4" />
                {:else if item.id === 'mapa'}
                  <MapIcon class="w-4 h-4" />
                {:else}
                  <Wallet class="w-4 h-4" />
                {/if}
              </span>
              {item.label}
            </span>
          </button>
        {/each}
      </nav>

      <!-- Right Pill Controls -->
      <div class="flex items-center gap-2 relative">
        <button
          type="button"
          onclick={() => (showInfoModal = true)}
          class="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#EAE6E1] text-[12.5px] font-semibold text-[#111317] hover:border-[#F2C3A7] transition-colors shadow-2xs cursor-pointer"
        >
          <Info class="w-3.5 h-3.5 text-[#D95B26]" />
          Información
        </button>

        <button
          type="button"
          onclick={() => (showNotifPanel = !showNotifPanel)}
          class="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#EAE6E1] text-[12.5px] font-semibold text-[#111317] hover:border-[#F2C3A7] transition-colors shadow-2xs cursor-pointer"
        >
          <Bell class="w-3.5 h-3.5" />
          <span class="hidden sm:inline">Notificaciones</span>
          {#if unreadCount > 0}
            <span class="w-2 h-2 rounded-full bg-[#D95B26] ring-2 ring-white"></span>
          {/if}
        </button>

        <button
          type="button"
          onclick={() => (mobilePreview = !mobilePreview)}
          title={mobilePreview ? 'Volver a vista Dashboard completa' : 'Ver en marco móvil'}
          class={`hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border text-[12px] font-semibold transition-colors cursor-pointer ${
            mobilePreview
              ? 'bg-[#111317] text-white border-[#111317]'
              : 'bg-white text-[#5C554F] border-[#EAE6E1] hover:text-[#111317] hover:border-[#F2C3A7]'
          }`}
        >
          {#if mobilePreview}
            <Monitor class="w-3.5 h-3.5" />
            Dashboard
          {:else}
            <Smartphone class="w-3.5 h-3.5" />
            Vista Móvil
          {/if}
        </button>

        <!-- Notifications Popover -->
        {#if showNotifPanel}
          <div
            transition:fly={{ y: 8, duration: 180 }}
            class="absolute right-0 top-[54px] w-[330px] bg-white rounded-[26px] border border-[#EAE6E1] shadow-[0_20px_50px_rgba(17,19,23,0.14)] p-4 z-50"
          >
            <div class="flex items-center justify-between pb-3 border-b border-[#F2EEEA]">
              <span class="text-[13px] font-extrabold text-[#111317]">
                Alertas de Pico Truncado
              </span>
              <button
                type="button"
                onclick={markAllRead}
                class="text-[11px] font-semibold text-[#C04A19] hover:text-[#9E3A11] cursor-pointer"
              >
                Marcar leídas
              </button>
            </div>
            <div class="divide-y divide-[#F4F0EC] mt-1">
              {#each notifications as n (n.id)}
                <div class="py-3 flex gap-2.5">
                  <span
                    class={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                      n.unread ? 'bg-[#D95B26]' : 'bg-[#D8CFC7]'
                    }`}
                  ></span>
                  <div>
                    <p class="text-[12.5px] font-bold text-[#111317]">{n.title}</p>
                    <p class="text-[11.5px] text-[#6E665F] mt-0.5 leading-snug">{n.body}</p>
                    <p class="text-[10px] font-semibold text-[#A0968D] mt-1">{n.time}</p>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    </div>

    <!-- Mobile subnav -->
    <div class="flex md:hidden items-center justify-around px-3 py-2 bg-white border-t border-[#EAE6E1]">
      {#each navItems as item (item.id)}
        {@const active = activeTab === item.id}
        <button
          type="button"
          onclick={() => (activeTab = item.id)}
          class={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 ${
            active ? 'bg-[#111317] text-white' : 'text-[#5C554F]'
          }`}
        >
          <span class={active ? 'text-[#F08048]' : ''}>
            {#if item.id === 'inicio'}
              <LayoutGrid class="w-4 h-4" />
            {:else if item.id === 'flota'}
              <SlidersHorizontal class="w-4 h-4" />
            {:else if item.id === 'mapa'}
              <MapIcon class="w-4 h-4" />
            {:else}
              <Wallet class="w-4 h-4" />
            {/if}
          </span>
          {item.label}
        </button>
      {/each}
    </div>
  </header>

  <!-- Main Content Container -->
  <main
    class={`mx-auto px-4 sm:px-6 pt-6 transition-all duration-300 ${
      mobilePreview
        ? 'max-w-[430px] my-6 bg-white rounded-[44px] border-[8px] border-[#111317] shadow-[0_30px_80px_rgba(17,19,23,0.24)] py-6 overflow-hidden'
        : 'max-w-[1280px]'
    }`}
  >
    <!-- Subtle Live Status Strip -->
    <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
      <div>
        <h1 class="text-[24px] sm:text-[28px] font-extrabold tracking-tight text-[#111317] leading-tight">
          {#if activeTab === 'inicio'}
            Tu traslado en Pico Truncado
          {:else if activeTab === 'flota'}
            Explorar Flota Premium
          {:else if activeTab === 'mapa'}
            Mapa en Vivo · Pico Truncado
          {:else}
            Perfil y Billetera Local
          {/if}
        </h1>
        <p class="text-[13px] text-[#837B73] mt-0.5">
          {#if activeTab === 'inicio'}
            Aplicación oficial de movilidad urbana y corporativa · Sin demoras ni intermediarios.
          {:else if activeTab === 'flota'}
            Filtrá por categoría, tarifa estimada y comodidades para cada recorrido.
          {:else if activeTab === 'mapa'}
            Tocá cualquier punto de referencia o unidad en movimiento para actualizar tu viaje.
          {:else}
            Gestioná tu saldo, métodos de pago y recibos de viaje.
          {/if}
        </p>
      </div>

      <div class="flex items-center gap-2">
        <span class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#EAE6E1] text-[12px] font-semibold text-[#111317]">
          <Wind class="w-3.5 h-3.5 text-[#837B73]" />
          12°C · Viento moderado
        </span>
        <span class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#EAE6E1] text-[12px] font-semibold text-[#111317] tabular-nums">
          <span class="w-2 h-2 rounded-full bg-[#D95B26] animate-pulse"></span>
          {VEHICLES.length} autos activos
        </span>
      </div>
    </div>

    <!-- Active View Content -->
    {#if activeTab === 'inicio'}
      <div
        in:fly={{ y: 10, duration: 240 }}
        class={`grid gap-6 items-start ${
          mobilePreview ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
        }`}
      >
        <!-- LEFT / CENTER COLUMN -->
        <div
          class={`${
            mobilePreview ? 'col-span-1' : 'lg:col-span-7'
          } bg-white rounded-[36px] border border-[#EAE6E1] shadow-[0_14px_42px_rgba(17,19,23,0.05)] p-5 sm:p-6 space-y-4`}
        >
          <!-- Top Inner Pills -->
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <button
                type="button"
                onclick={() => (showInfoModal = true)}
                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF8F6] border border-[#EFEAE4] text-[12px] font-semibold text-[#111317] hover:border-[#F2C3A7] transition-colors cursor-pointer"
              >
                <Info class="w-3.5 h-3.5 text-[#D95B26]" />
                Tarifas fijas
              </button>
              <button
                type="button"
                onclick={() => (activeTab = 'flota')}
                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF8F6] border border-[#EFEAE4] text-[12px] font-semibold text-[#111317] hover:border-[#F2C3A7] transition-colors cursor-pointer"
              >
                <SlidersHorizontal class="w-3.5 h-3.5 text-[#111317]" />
                Filtros ({VEHICLES.length})
              </button>
            </div>
            <span class="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9A8F85]">
              Centro · Pico Truncado
            </span>
          </div>

          <!-- 1. HERO SILK-APRICOT CARD (#FAF1EC) — "VEHÍCULO MÁS CERCANO" -->
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <!-- svelte-ignore a11y_no_static_element_interactions -->
          <div
            onclick={() => (selectedVehicle = nearestVehicle)}
            class={`rounded-[28px] bg-[#FAF1EC] p-5 sm:p-6 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 border ${
              selectedVehicle.id === nearestVehicle.id
                ? 'border-[#D95B26]/40 ring-2 ring-[#D95B26]/12'
                : 'border-[#F2E2D8] hover:border-[#EABBA0]'
            }`}
          >
            <div class="flex items-center justify-between">
              <span class="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#9E3A11]">
                VEHÍCULO MÁS CERCANO
              </span>
              <span class="inline-flex items-center gap-1 text-[11px] font-bold text-[#111317] bg-white/90 px-2.5 py-1 rounded-full shadow-2xs">
                <Star class="w-3 h-3 fill-[#D95B26] text-[#D95B26]" />
                {nearestVehicle.driver.rating.toFixed(2)}
              </span>
            </div>

            <div class="my-1 flex items-center justify-center overflow-hidden">
              <img
                src={nearestVehicle.image}
                alt={nearestVehicle.name}
                style="-webkit-mask-image: radial-gradient(ellipse 68% 66% at 50% 52%, black 46%, transparent 94%); mask-image: radial-gradient(ellipse 68% 66% at 50% 52%, black 46%, transparent 94%);"
                class="w-full max-h-[190px] object-contain scale-115 select-none"
              />
            </div>

            <div class="flex items-end justify-between gap-3 pt-1">
              <div>
                <h2 class="text-[20px] sm:text-[22px] font-extrabold tracking-tight text-[#111317]">
                  {nearestVehicle.name}
                </h2>
                <div class="flex items-center gap-3 mt-1 text-[12px] font-semibold text-[#7A6A60] tabular-nums">
                  <span class="inline-flex items-center gap-1">
                    <Navigation class="w-3.5 h-3.5 text-[#C04A19]" />
                    {nearestVehicle.distanceMeters} m
                  </span>
                  <span class="inline-flex items-center gap-1">
                    <Footprints class="w-3.5 h-3.5" />
                    {nearestVehicle.etaMinutes} min
                  </span>
                  <Snowflake class="w-3.5 h-3.5" />
                  <Zap class="w-3.5 h-3.5 text-[#D95B26]" />
                </div>
              </div>

              <div class="text-right">
                <span class="text-[16px] sm:text-[18px] font-extrabold text-[#111317] tabular-nums">
                  {formatARS(nearestVehicle.priceTrip)}
                </span>
                <span class="block text-[11px] font-medium text-[#8F7668]">/ viaje base</span>
              </div>
            </div>
          </div>

          <!-- Quick Fleet Strip -->
          <div class="flex items-center gap-2 overflow-x-auto pb-1">
            {#each VEHICLES.slice(0, 4) as v (v.id)}
              {@const active = selectedVehicle.id === v.id}
              <button
                type="button"
                onclick={() => (selectedVehicle = v)}
                class={`shrink-0 px-3.5 py-2 rounded-2xl text-[12px] font-bold transition-all cursor-pointer border flex items-center gap-2 ${
                  active
                    ? 'bg-[#FDF3ED] border-[#F0B998] text-[#111317]'
                    : 'bg-[#FAF8F6] border-[#EFEAE4] text-[#5C554F] hover:border-[#DFD6CE]'
                }`}
              >
                <span
                  class={`w-1.5 h-1.5 rounded-full ${
                    active ? 'bg-[#D95B26]' : 'bg-[#C7BEB5]'
                  }`}
                ></span>
                <span>{v.name}</span>
                <span class="text-[10.5px] opacity-70 tabular-nums">{v.etaMinutes}m</span>
              </button>
            {/each}
          </div>

          <!-- 2. MIDDLE 2-COLUMN BENTO ROW: Mini Map + Warm Sand User/Balance Card -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="h-[175px]">
              <PicoTruncadoMap
                vehicles={VEHICLES}
                {selectedVehicle}
                landmarks={PICO_TRUNCADO_LANDMARKS}
                {origin}
                {destination}
                mode="mini"
                {rideStatus}
                onExpandClick={() => (activeTab = 'mapa')}
              />
            </div>

            <!-- Warm Sand Profile & Balance Card (#F5EFEA) -->
            <button
              type="button"
              onclick={() => (activeTab = 'billetera')}
              class="h-[175px] rounded-[24px] bg-[#F5EFEA] hover:bg-[#EFE6DF] hover:-translate-y-0.5 transition-all p-5 flex flex-col items-center justify-center text-center cursor-pointer border border-[#EAE0D7]"
            >
              <div class="w-12 h-12 rounded-full bg-[#111317] text-white flex items-center justify-center text-sm font-extrabold mb-2.5 shadow-sm ring-2 ring-[#D95B26]/25">
                VS
              </div>
              <p class="text-[13px] font-semibold text-[#5E564E]">Valentín Sosa</p>
              <p class="text-[22px] font-extrabold tracking-tight text-[#111317] mt-1 tabular-nums">
                {formatARSExact(balance)}
              </p>
              <span class="text-[11px] font-semibold text-[#C04A19] mt-1">
                Billetera TruncadoGo →
              </span>
            </button>
          </div>

          <!-- 3. BOTTOM CARBON OBSIDIAN CARD — "RUTAS FRECUENTES" -->
          <div class="rounded-[28px] bg-[#111317] text-white p-5 sm:p-6 border border-white/[0.06] relative overflow-hidden">
            <div class="absolute -right-12 -bottom-12 w-44 h-44 rounded-full bg-[#D95B26]/12 blur-2xl pointer-events-none"></div>

            <div class="flex items-center justify-between mb-3 relative z-10">
              <span class="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#F08048]">
                RUTAS FRECUENTES · PICO TRUNCADO
              </span>
              <button
                type="button"
                onclick={() => (activeTab = 'flota')}
                class="text-white/50 hover:text-white transition-colors cursor-pointer"
                title="Ver todas las opciones"
              >
                <MoreHorizontal class="w-4 h-4" />
              </button>
            </div>

            <div class="divide-y divide-white/[0.08] relative z-10">
              {#each SAVED_ROUTES as offer (offer.id)}
                <button
                  type="button"
                  onclick={() => handleApplySavedRoute(offer)}
                  class="w-full py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4 text-left group cursor-pointer"
                >
                  <div class="min-w-0">
                    <p class="text-[16px] font-bold text-white group-hover:text-[#F5A173] transition-colors">
                      {offer.title}
                    </p>
                    <p class="text-[12px] text-white/60 truncate mt-0.5">{offer.subtitle}</p>
                    <div class="flex items-center gap-3 mt-1.5 text-[11px] font-medium text-white/45 tabular-nums">
                      <span class="inline-flex items-center gap-1">
                        <Clock class="w-3 h-3 text-[#F08048]" />
                        &lt; {offer.etaMinutes} min
                      </span>
                      <span>· {offer.distanceKm} km</span>
                      <span class="text-white/85 font-semibold">
                        ~{formatARS(offer.estimatedPrice)}
                      </span>
                    </div>
                  </div>

                  <span class="w-9 h-9 rounded-full bg-white/[0.09] group-hover:bg-[#D95B26] group-hover:text-white flex items-center justify-center shrink-0 transition-all">
                    <ArrowRight class="w-4 h-4" />
                  </span>
                </button>
              {/each}
            </div>
          </div>
        </div>

        <!-- RIGHT COLUMN — Vehicle Detail & Instant Booking Card -->
        <div class={mobilePreview ? 'col-span-1' : 'lg:col-span-5 lg:sticky lg:top-[96px]'}>
          <VehicleDetailSheet
            vehicle={selectedVehicle}
            landmarks={PICO_TRUNCADO_LANDMARKS}
            {origin}
            {destination}
            onChangeOrigin={(lm) => (origin = lm)}
            onChangeDestination={(lm) => (destination = lm)}
            onSwapRoute={handleSwapRoute}
            {rideStatus}
            onBookRide={handleBookRide}
            onCancelRide={handleCancelRide}
            onCompleteRide={handleCompleteRide}
            onOpenFullMap={() => (activeTab = 'mapa')}
            estimatedPrice={routeMetrics.estimatedPrice}
            distanceKm={routeMetrics.distanceKm}
          />
        </div>
      </div>
    {:else if activeTab === 'flota'}
      <div in:fly={{ y: 10, duration: 240 }}>
        <FleetFilterView
          vehicles={VEHICLES}
          {selectedVehicle}
          onSelectAndBook={(v) => {
            selectedVehicle = v;
            activeTab = 'inicio';
          }}
          {selectedCategory}
          onChangeCategory={(cat) => (selectedCategory = cat)}
          {minPrice}
          {maxPrice}
          onChangeMinPrice={(val) => (minPrice = val)}
          onChangeMaxPrice={(val) => (maxPrice = val)}
          {selectedTags}
          onToggleTag={handleToggleTag}
          onResetFilters={handleResetFilters}
        />
      </div>
    {:else if activeTab === 'mapa'}
      <div
        in:fly={{ y: 10, duration: 240 }}
        class="relative h-[660px] rounded-[34px] overflow-hidden shadow-[0_14px_45px_rgba(17,19,23,0.08)]"
      >
        <PicoTruncadoMap
          vehicles={VEHICLES}
          {selectedVehicle}
          onSelectVehicle={(v) => (selectedVehicle = v)}
          landmarks={PICO_TRUNCADO_LANDMARKS}
          {origin}
          {destination}
          onSelectDestination={(lm) => {
            if (lm.id !== origin.id) destination = lm;
          }}
          mode="full"
          {rideStatus}
        />

        <!-- Floating Top Route Selector Pill -->
        <div class="absolute top-4 left-4 right-4 sm:right-auto sm:w-[370px] z-30 bg-white/95 backdrop-blur-md rounded-[22px] p-3.5 shadow-lg border border-[#EAE6E1] flex items-center justify-between gap-3">
          <div class="min-w-0">
            <p class="text-[10px] font-bold uppercase tracking-wider text-[#C04A19]">
              Recorrido activo · {routeMetrics.distanceKm.toFixed(1)} km
            </p>
            <p class="text-[13px] font-bold text-[#111317] truncate">
              {origin.shortName} → {destination.shortName}
            </p>
          </div>
          <button
            type="button"
            onclick={() => (activeTab = 'flota')}
            class="w-9 h-9 rounded-full bg-[#FAF8F6] hover:bg-[#D95B26] hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer border border-[#EFEAE4]"
            title="Filtrar vehículos"
          >
            <SlidersHorizontal class="w-4 h-4" />
          </button>
        </div>

        <!-- Floating Carbon Obsidian Bottom Card -->
        <div class="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:w-[430px] z-30 rounded-[28px] bg-[#111317] text-white p-5 shadow-[0_22px_54px_rgba(17,19,23,0.42)] border border-white/10 overflow-hidden">
          <div class="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-[#D95B26]/16 blur-2xl pointer-events-none"></div>

          <div class="flex items-center justify-between gap-4 relative z-10">
            <div class="space-y-1">
              <span class="inline-block text-[10px] font-bold uppercase tracking-[0.14em] text-[#F08048]">
                {rideStatus === 'en_route'
                  ? 'EN CAMINO A TU UBICACIÓN'
                  : selectedVehicle.categoryLabel}
              </span>
              <h3 class="text-[20px] font-extrabold tracking-tight leading-tight">
                {selectedVehicle.name}
              </h3>
              <button
                type="button"
                onclick={() => (activeTab = 'inicio')}
                class="inline-flex items-center gap-1 text-[12px] font-semibold text-white/70 hover:text-[#F5A173] transition-colors cursor-pointer"
              >
                Sobre el vehículo →
              </button>
            </div>

            <div class="w-[155px] h-[82px] rounded-2xl overflow-hidden bg-[#111317] flex items-center justify-center shrink-0">
              <img
                src={selectedVehicle.image}
                alt={selectedVehicle.name}
                style="-webkit-mask-image: radial-gradient(ellipse 68% 66% at 50% 52%, black 48%, transparent 94%); mask-image: radial-gradient(ellipse 68% 66% at 50% 52%, black 48%, transparent 94%);"
                class={`w-full h-full object-contain ${
                  selectedVehicle.imageBg === 'blush' ? 'rounded-xl bg-[#FAF1EC] p-1' : ''
                }`}
              />
            </div>
          </div>

          <div class="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between gap-3 relative z-10">
            <div>
              <p class="text-[11px] text-white/55">
                {selectedVehicle.driver.name} · {selectedVehicle.driver.plate}
              </p>
              <p class="text-[17px] font-extrabold tabular-nums">
                {formatARS(routeMetrics.estimatedPrice)}
                <span class="text-[11px] font-medium text-white/55">
                  · {selectedVehicle.etaMinutes} min
                </span>
              </p>
            </div>

            {#if rideStatus === 'idle'}
              <button
                type="button"
                onclick={handleBookRide}
                class="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#DF622C] to-[#C04A19] text-white text-[13px] font-bold hover:from-[#D95B26] hover:to-[#AD4013] shadow-[0_8px_20px_rgba(217,91,38,0.3)] transition-all cursor-pointer"
              >
                Pedir Ahora
              </button>
            {:else}
              <button
                type="button"
                onclick={() => (activeTab = 'inicio')}
                class="px-4 py-2.5 rounded-full bg-white text-[#111317] text-[12px] font-bold hover:bg-[#FAF1EC] transition-colors cursor-pointer"
              >
                Ver estado
              </button>
            {/if}
          </div>
        </div>
      </div>
    {:else}
      <div in:fly={{ y: 10, duration: 240 }}>
        <WalletHistoryView
          {balance}
          onAddFunds={(amount) => (balance += amount)}
          {trips}
          {activePayment}
          onChangePayment={(method) => (activePayment = method)}
        />
      </div>
    {/if}
  </main>

  <!-- Information Modal -->
  {#if showInfoModal}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      transition:fade={{ duration: 160 }}
      onclick={() => (showInfoModal = false)}
      class="fixed inset-0 z-50 bg-[#111317]/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        transition:scale={{ start: 0.94, duration: 180 }}
        onclick={(e) => e.stopPropagation()}
        class="w-full max-w-[460px] bg-white rounded-[32px] p-6 shadow-2xl border border-[#EAE6E1] space-y-5"
      >
        <div class="flex items-start justify-between">
          <div>
            <span class="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#C04A19]">
              MOVILIDAD LOCAL EXCLUSIVA
            </span>
            <h3 class="text-[22px] font-extrabold text-[#111317] mt-1">
              Truncado<span class="text-[#D95B26]">Go</span> · Pico Truncado
            </h3>
          </div>
          <button
            type="button"
            onclick={() => (showInfoModal = false)}
            class="w-8 h-8 rounded-full bg-[#FAF8F6] flex items-center justify-center text-[#111317] hover:bg-[#111317] hover:text-white transition-colors cursor-pointer"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <p class="text-[13px] text-[#5C554F] leading-relaxed">
          Diseñada exclusivamente como la plataforma unificada de traslados de
          <strong class="text-[#111317]">Pico Truncado, Santa Cruz</strong>. Conecta vecinos,
          personal petrolero y visitantes con una flota moderna de vehículos verificados en
          cuestión de minutos.
        </p>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-[20px] bg-[#FAF1EC] border border-[#F3DDD0] p-4">
            <ShieldCheck class="w-5 h-5 text-[#D95B26] mb-2" />
            <p class="text-[13px] font-bold text-[#111317]">Choferes locales</p>
            <p class="text-[11px] text-[#786459] mt-0.5">
              100% habilitados con seguimiento GPS.
            </p>
          </div>
          <div class="rounded-[20px] bg-[#F5EFEA] border border-[#EAE0D7] p-4">
            <Wind class="w-5 h-5 text-[#111317] mb-2" />
            <p class="text-[13px] font-bold text-[#111317]">Tarifa transparente</p>
            <p class="text-[11px] text-[#6E665E] mt-0.5">
              Sin recargos sorpresa por clima patagónico.
            </p>
          </div>
        </div>

        <button
          type="button"
          onclick={() => (showInfoModal = false)}
          class="w-full py-3.5 rounded-full bg-gradient-to-r from-[#DF622C] to-[#C04A19] text-white text-[13.5px] font-bold hover:from-[#D95B26] hover:to-[#AD4013] shadow-[0_8px_20px_rgba(217,91,38,0.25)] transition-all cursor-pointer"
        >
          Entendido
        </button>
      </div>
    </div>
  {/if}
</div>
