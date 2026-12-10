<script lang="ts">
  import { fade, fly, scale } from 'svelte/transition';
  import {
    Info,
    Bell,
    ArrowRight,
    Navigation,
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
    Sparkles
  } from 'lucide-svelte';
  import {
    INITIAL_NOTIFICATIONS,
    PICO_TRUNCADO_LANDMARKS,
    SAVED_ROUTES,
    TRIP_HISTORY,
    VEHICLES,
    formatARS,
    type Landmark,
    type NotificationItem,
    type RideStatus,
    type SavedRouteOffer,
    type TripRecord,
    type Vehicle,
    type VehicleCategory
  } from '$lib/data/picoTruncado';
  import PicoTruncadoMap from '$lib/components/PicoTruncadoMap.svelte';
  import QuickRideRequestCard, {
    type RideVehicleType
  } from '$lib/components/QuickRideRequestCard.svelte';
  import FleetFilterView from '$lib/components/FleetFilterView.svelte';
  import WalletHistoryView from '$lib/components/WalletHistoryView.svelte';

  type TabKey = 'inicio' | 'flota' | 'mapa' | 'billetera';

  let activeTab = $state<TabKey>('inicio');
  let mobilePreview = $state(false);

  let originId = $state('');
  let destinationId = $state('');
  let vehicleType = $state<RideVehicleType>('cercano');
  let deliveryNotes = $state('');

  let selectedVehicle = $state<Vehicle>(VEHICLES[1]);
  let rideStatus = $state<RideStatus>('idle');

  let balance = $state(48650);
  let activePayment = $state('Saldo TruncadoGo');
  let trips = $state<TripRecord[]>([...TRIP_HISTORY]);

  let selectedCategory = $state<VehicleCategory | 'all'>('all');
  let minPrice = $state(2500);
  let maxPrice = $state(5500);
  let selectedTags = $state<string[]>([]);

  let showInfoModal = $state(false);
  let showNotifPanel = $state(false);
  let notifications = $state<NotificationItem[]>([...INITIAL_NOTIFICATIONS]);

  const nearestVehicle = VEHICLES[0];
  const unreadCount = $derived(notifications.filter((n) => n.unread).length);

  const activeOrigin = $derived<Landmark>(
    PICO_TRUNCADO_LANDMARKS.find((l) => l.id === originId) ?? PICO_TRUNCADO_LANDMARKS[0]
  );
  const activeDestination = $derived<Landmark>(
    PICO_TRUNCADO_LANDMARKS.find((l) => l.id === destinationId) ?? PICO_TRUNCADO_LANDMARKS[2]
  );

  const VEHICLE_MULTIPLIERS: Record<
    RideVehicleType,
    { factor: number; baseMin: number; eta: number; label: string }
  > = {
    cercano: { factor: 1.0, baseMin: 2600, eta: 3, label: 'Más cercano' },
    auto: { factor: 1.15, baseMin: 3100, eta: 4, label: 'Auto' },
    moto: { factor: 0.7, baseMin: 1800, eta: 2, label: 'Moto' },
    bicicleta: { factor: 0.5, baseMin: 1300, eta: 5, label: 'Bicicleta' }
  };

  const routeMetrics = $derived.by(() => {
    const cfg = VEHICLE_MULTIPLIERS[vehicleType];
    const hasPair = Boolean(originId && destinationId && originId !== destinationId);

    if (!hasPair) {
      return {
        distanceKm: 2.2,
        estimatedPrice: cfg.baseMin,
        etaMinutes: cfg.eta
      };
    }

    const dx = activeDestination.x - activeOrigin.x;
    const dy = activeDestination.y - activeOrigin.y;
    const euclidean = Math.sqrt(dx * dx + dy * dy);
    const km = Math.max(1.1, Number((euclidean * 0.11).toFixed(1)));
    const raw = (2400 + km * 620) * cfg.factor;
    const price = Math.max(cfg.baseMin, Math.round(raw / 100) * 100);
    return {
      distanceKm: km,
      estimatedPrice: price,
      etaMinutes: cfg.eta
    };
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
    const cfg = VEHICLE_MULTIPLIERS[vehicleType];
    const vehicleTitle =
      vehicleType === 'auto'
        ? `Auto · ${selectedVehicle.name}`
        : vehicleType === 'cercano'
          ? `${nearestVehicle.name} (Más cercano)`
          : `${cfg.label} · TruncadoGo`;

    const newTrip: TripRecord = {
      id: `tr-${Date.now()}`,
      dateLabel: 'Hoy, recién finalizado',
      vehicleName: vehicleTitle,
      route: `${activeOrigin.shortName} → ${activeDestination.shortName}`,
      duration: `${Math.max(4, Math.round(routeMetrics.distanceKm * 2.6))} min`,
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

  function handleSwapLocations() {
    const prev = originId;
    originId = destinationId;
    destinationId = prev;
  }

  function handleClearLocations() {
    originId = '';
    destinationId = '';
    deliveryNotes = '';
    rideStatus = 'idle';
  }

  function handleApplySavedRoute(offer: SavedRouteOffer) {
    originId = offer.originId;
    destinationId = offer.destinationId;
    vehicleType = offer.vehicleCategory === 'urbano' ? 'cercano' : 'auto';
    const matchingVehicle =
      VEHICLES.find((v) => v.category === offer.vehicleCategory) || VEHICLES[0];
    selectedVehicle = matchingVehicle;
    rideStatus = 'idle';
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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

<div class="min-h-screen bg-[#EFECE7] text-[#111317] pb-16">
  <!-- Top High-Contrast Minimal Luxury Navigation Bar -->
  <header class="sticky top-0 z-40 bg-[#EFECE7]/92 backdrop-blur-xl border-b border-[#DDD6CC]">
    <div class="max-w-[1280px] mx-auto px-4 sm:px-6 h-[74px] flex items-center justify-between gap-4">
      <!-- Brand Identity -->
      <div class="flex items-center gap-3">
        <button
          type="button"
          onclick={() => (activeTab = 'inicio')}
          class="flex items-center gap-2.5 cursor-pointer group"
        >
          <div class="w-10 h-10 rounded-[14px] bg-[#111317] text-white flex items-center justify-center shadow-[0_6px_18px_rgba(17,19,23,0.22)] ring-1 ring-[#CC4F1C]/35 group-hover:scale-105 transition-transform relative overflow-hidden">
            <span class="absolute -right-2 -top-2 w-5 h-5 rounded-full bg-[#CC4F1C]/45 blur-xs"></span>
            <Navigation class="w-4 h-4 text-[#F5925B] fill-[#F5925B] -rotate-12 relative z-10" />
          </div>
          <div class="text-left">
            <span class="block text-[16.5px] font-extrabold tracking-tight text-[#111317] leading-none">
              Truncado<span class="text-[#B33F11]">Go</span>
            </span>
            <span class="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#4B4640] mt-1">
              <span class="w-1.5 h-1.5 rounded-full bg-[#CC4F1C]"></span>
              Pico Truncado · SC
            </span>
          </div>
        </button>
      </div>

      <!-- Center Navigation Pills -->
      <nav class="hidden md:flex items-center bg-white p-1.5 rounded-full border border-[#D8D1C8] shadow-[0_4px_16px_rgba(17,19,23,0.06)]">
        {#each navItems as item (item.id)}
          {@const active = activeTab === item.id}
          <button
            type="button"
            onclick={() => (activeTab = item.id)}
            class={`relative px-4 py-2 rounded-full text-[13px] font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
              active ? 'bg-[#111317] text-white shadow-xs' : 'text-[#3D3833] hover:text-[#111317]'
            }`}
          >
            <span class="relative z-10 flex items-center gap-2">
              <span class={active ? 'text-[#F5925B]' : 'text-[#554F49]'}>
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
          class="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#D8D1C8] text-[12.5px] font-bold text-[#111317] hover:border-[#CC4F1C] transition-colors shadow-2xs cursor-pointer"
        >
          <Info class="w-3.5 h-3.5 text-[#B33F11]" />
          Información
        </button>

        <button
          type="button"
          onclick={() => (showNotifPanel = !showNotifPanel)}
          class="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#D8D1C8] text-[12.5px] font-bold text-[#111317] hover:border-[#CC4F1C] transition-colors shadow-2xs cursor-pointer"
        >
          <Bell class="w-3.5 h-3.5 text-[#111317]" />
          <span class="hidden sm:inline">Notificaciones</span>
          {#if unreadCount > 0}
            <span class="w-2.5 h-2.5 rounded-full bg-[#CC4F1C] ring-2 ring-white"></span>
          {/if}
        </button>

        <button
          type="button"
          onclick={() => (mobilePreview = !mobilePreview)}
          title={mobilePreview ? 'Volver a vista Dashboard completa' : 'Ver en marco móvil'}
          class={`hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border text-[12px] font-bold transition-colors cursor-pointer ${
            mobilePreview
              ? 'bg-[#111317] text-white border-[#111317]'
              : 'bg-white text-[#3D3833] border-[#D8D1C8] hover:text-[#111317] hover:border-[#CC4F1C]'
          }`}
        >
          {#if mobilePreview}
            <Monitor class="w-3.5 h-3.5 text-[#F5925B]" />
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
            class="absolute right-0 top-[54px] w-[335px] bg-white rounded-[26px] border border-[#D8D1C8] shadow-[0_22px_52px_rgba(17,19,23,0.18)] p-4 z-50"
          >
            <div class="flex items-center justify-between pb-3 border-b border-[#EAE4DC]">
              <span class="text-[13.5px] font-extrabold text-[#111317]">
                Alertas de Pico Truncado
              </span>
              <button
                type="button"
                onclick={markAllRead}
                class="text-[11.5px] font-bold text-[#9A330B] hover:text-[#111317] cursor-pointer"
              >
                Marcar leídas
              </button>
            </div>
            <div class="divide-y divide-[#EFEAE4] mt-1">
              {#each notifications as n (n.id)}
                <div class="py-3 flex gap-2.5">
                  <span
                    class={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                      n.unread ? 'bg-[#CC4F1C]' : 'bg-[#CBC3BA]'
                    }`}
                  ></span>
                  <div>
                    <p class="text-[13px] font-bold text-[#111317]">{n.title}</p>
                    <p class="text-[12px] text-[#4B4640] mt-0.5 leading-snug">{n.body}</p>
                    <p class="text-[10.5px] font-semibold text-[#5E5851] mt-1">{n.time}</p>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    </div>

    <!-- Mobile subnav -->
    <div class="flex md:hidden items-center justify-around px-3 py-2 bg-white border-t border-[#DDD6CC]">
      {#each navItems as item (item.id)}
        {@const active = activeTab === item.id}
        <button
          type="button"
          onclick={() => (activeTab = item.id)}
          class={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 ${
            active ? 'bg-[#111317] text-white' : 'text-[#3D3833]'
          }`}
        >
          <span class={active ? 'text-[#F5925B]' : ''}>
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
        ? 'max-w-[430px] my-6 bg-[#EFECE7] rounded-[44px] border-[8px] border-[#111317] shadow-[0_30px_80px_rgba(17,19,23,0.28)] py-6 overflow-hidden'
        : 'max-w-[1280px]'
    }`}
  >
    <!-- Live Status Strip -->
    <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
      <div>
        <h1 class="text-[24px] sm:text-[28px] font-extrabold tracking-tight text-[#111317] leading-tight">
          {#if activeTab === 'inicio'}
            Pedir un viaje en Pico Truncado
          {:else if activeTab === 'flota'}
            Explorar Flota Premium
          {:else if activeTab === 'mapa'}
            Mapa en Vivo · Pico Truncado
          {:else}
            Perfil y Billetera Local
          {/if}
        </h1>
        <p class="text-[13.5px] font-medium text-[#4B4640] mt-1">
          {#if activeTab === 'inicio'}
            Indicá origen y destino para ver el recorrido al instante y confirmar tu traslado.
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
        <span class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#D8D1C8] text-[12px] font-bold text-[#111317] shadow-2xs">
          <Wind class="w-3.5 h-3.5 text-[#554F49]" />
          12°C · Viento moderado
        </span>
        <span class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#D8D1C8] text-[12px] font-bold text-[#111317] tabular-nums shadow-2xs">
          <span class="w-2 h-2 rounded-full bg-[#CC4F1C] animate-pulse"></span>
          {VEHICLES.length} autos activos
        </span>
      </div>
    </div>

    <!-- Active View Content -->
    {#if activeTab === 'inicio'}
      <div in:fly={{ y: 10, duration: 240 }} class="space-y-6">
        <!-- SECTION 1 (PRIMARY HERO): QUICK RIDE REQUEST -->
        <div class={mobilePreview ? 'w-full' : 'max-w-[820px] mx-auto'}>
          <QuickRideRequestCard
            landmarks={PICO_TRUNCADO_LANDMARKS}
            vehicles={VEHICLES}
            {selectedVehicle}
            {originId}
            {destinationId}
            {vehicleType}
            {deliveryNotes}
            {rideStatus}
            onChangeOriginId={(id) => (originId = id)}
            onChangeDestinationId={(id) => (destinationId = id)}
            onSwapLocations={handleSwapLocations}
            onClearLocations={handleClearLocations}
            onChangeVehicleType={(type) => (vehicleType = type)}
            onChangeDeliveryNotes={(notes) => (deliveryNotes = notes)}
            onBookRide={handleBookRide}
            onCancelRide={handleCancelRide}
            onCompleteRide={handleCompleteRide}
            onOpenFullMap={() => (activeTab = 'mapa')}
            estimatedPrice={routeMetrics.estimatedPrice}
            distanceKm={routeMetrics.distanceKm}
            etaMinutes={routeMetrics.etaMinutes}
          />
        </div>

        <!-- SECTION 2: FREQUENT ROUTES + READ-ONLY HIGH-CONTRAST MARKETING CARDS -->
        <div
          class={`grid gap-5 items-stretch ${
            mobilePreview ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
          }`}
        >
          <!-- Carbon Obsidian Card — Rutas Frecuentes (Crisp white/amber legibility) -->
          <div
            class={`${
              mobilePreview ? 'col-span-1' : 'lg:col-span-5'
            } rounded-[30px] bg-[#111317] text-white p-5 sm:p-6 border border-white/10 shadow-[0_14px_38px_rgba(17,19,23,0.16)] relative overflow-hidden flex flex-col gap-4`}
          >
            <div class="absolute -right-12 -bottom-12 w-44 h-44 rounded-full bg-[#CC4F1C]/16 blur-2xl pointer-events-none"></div>

            <div class="flex items-center justify-between mb-3 relative z-10">
              <span class="text-[11px] font-bold uppercase tracking-[0.15em] text-[#F5925B]">
                RUTAS FRECUENTES · 1 CLIC
              </span>
              <button
                type="button"
                onclick={() => (activeTab = 'flota')}
                class="text-white/75 hover:text-white transition-colors cursor-pointer"
                title="Ver toda la flota"
              >
                <MoreHorizontal class="w-4 h-4" />
              </button>
            </div>

            <div class="divide-y divide-white/12 relative z-10">
              {#each SAVED_ROUTES as offer (offer.id)}
                <button
                  type="button"
                  onclick={() => handleApplySavedRoute(offer)}
                  class="w-full py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4 text-left group cursor-pointer"
                >
                  <div class="min-w-0">
                    <p class="text-[15px] font-bold text-white group-hover:text-[#FBB086] transition-colors">
                      {offer.subtitle}
                    </p>
                    <div class="flex items-center gap-3 mt-1 text-[12px] font-medium text-white/75 tabular-nums">
                      <span class="inline-flex items-center gap-1">
                        <Clock class="w-3.5 h-3.5 text-[#F5925B]" />
                        &lt; {offer.etaMinutes} min
                      </span>
                      <span class="text-white/40">·</span>
                      <span>{offer.distanceKm} km</span>
                      <span class="text-white/40">·</span>
                      <span class="text-white font-bold">
                        ~{formatARS(offer.estimatedPrice)}
                      </span>
                    </div>
                  </div>

                  <span class="w-9 h-9 rounded-full bg-white/14 group-hover:bg-[#CC4F1C] text-white flex items-center justify-center shrink-0 transition-all">
                    <ArrowRight class="w-4 h-4" />
                  </span>
                </button>
              {/each}
            </div>
          </div>

          <!-- Marketing Read-Only Card 1 — Warm Ivory-Apricot (#FDF5F0) -->
          <article
            class={`${
              mobilePreview ? 'col-span-1' : 'lg:col-span-4'
            } rounded-[30px] bg-[#FDF5F0] p-5 sm:p-6 border border-[#E5CEBF] shadow-[0_10px_30px_rgba(17,19,23,0.05)] flex flex-col justify-between gap-4 select-none`}
          >
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#9A330B]">
                EXPERIENCIA TRUNCADOGO
              </span>
              <span class="inline-flex items-center gap-1 text-[11px] font-bold text-[#111317] bg-white border border-[#E5D5CA] px-2.5 py-1 rounded-full shadow-2xs">
                <Sparkles class="w-3 h-3 text-[#B33F11]" />
                24/7 Local
              </span>
            </div>

            <div class="overflow-hidden rounded-[20px] ring-1 ring-[#111317]/12 shadow-sm bg-[#111317]/5">
              <img
                src="/cars/imageflota.jpg"
                alt="Flota local en Paseo Bridasaurio, Pico Truncado"
                class="w-full h-[155px] object-cover object-center select-none"
              />
            </div>

            <div class="space-y-2.5">
              <h2 class="text-[19px] font-extrabold tracking-tight text-[#111317] leading-snug">
                Llegá antes, viajá mejor
              </h2>
              <p class="text-[13px] font-medium text-[#433A34] leading-relaxed">
                Movete por todo Pico Truncado sin demoras ni recargos sorpresa. Unidades
                verificadas a minutos de tu puerta.
              </p>
              <div class="flex flex-wrap items-center gap-1.5 pt-1">
                <span class="text-[11px] font-bold text-[#9A330B] bg-white border border-[#E7C7B2] px-2.5 py-1 rounded-full">
                  Tarifa clara antes de salir
                </span>
                <span class="text-[11px] font-bold text-[#3D3833] bg-white/90 border border-[#E5D9CF] px-2.5 py-1 rounded-full">
                  Choferes locales
                </span>
              </div>
            </div>
          </article>

          <!-- Marketing Read-Only Card 2 — Clean Pearl-Sand (#F7F3EE) -->
          <article
            class={`${
              mobilePreview ? 'col-span-1' : 'lg:col-span-3'
            } rounded-[30px] bg-white p-5 sm:p-6 border border-[#DED8D0] shadow-[0_10px_30px_rgba(17,19,23,0.05)] flex flex-col justify-between gap-4 select-none`}
          >
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#4B4640]">
                ENVÍOS Y TRASLADOS
              </span>
              <span class="text-[10.5px] font-bold uppercase tracking-wider text-[#9A330B] bg-[#FDF2EA] border border-[#EBB897] px-2.5 py-0.5 rounded-full">
                Express
              </span>
            </div>

            <div class="overflow-hidden rounded-[20px] ring-1 ring-[#111317]/12 shadow-sm bg-[#111317]/5">
              <img
                src="/cars/image_b9dac5fe.jpg"
                alt="Servicio de delivery express en moto"
                class="w-full h-[155px] object-cover object-[center_32%] select-none"
              />
            </div>

            <div class="space-y-2">
              <h2 class="text-[19px] font-extrabold tracking-tight text-[#111317] leading-snug">
                Tu ciudad en un solo toque
              </h2>
              <p class="text-[13px] font-medium text-[#433E39] leading-relaxed">
                Elegí auto, moto o bici para viajar o enviar un paquete al instante. Pagá con
                Mercado Pago o efectivo.
              </p>
            </div>
          </article>
        </div>
      </div>
    {:else if activeTab === 'flota'}
      <div in:fly={{ y: 10, duration: 240 }}>
        <FleetFilterView
          vehicles={VEHICLES}
          {selectedVehicle}
          onSelectAndBook={(v) => {
            selectedVehicle = v;
            vehicleType = 'auto';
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
        class="relative h-[660px] rounded-[34px] overflow-hidden border border-[#D8D1C8] shadow-[0_14px_45px_rgba(17,19,23,0.1)]"
      >
        <PicoTruncadoMap
          vehicles={VEHICLES}
          {selectedVehicle}
          onSelectVehicle={(v) => (selectedVehicle = v)}
          landmarks={PICO_TRUNCADO_LANDMARKS}
          origin={activeOrigin}
          destination={activeDestination}
          onSelectDestination={(lm) => {
            if (lm.id !== activeOrigin.id) {
              if (!originId) originId = activeOrigin.id;
              destinationId = lm.id;
            }
          }}
          mode="full"
          {rideStatus}
        />

        <!-- Floating Top Route Selector Pill -->
        <div class="absolute top-4 left-4 right-4 sm:right-auto sm:w-[375px] z-30 bg-white rounded-[22px] p-3.5 shadow-lg border border-[#D8D1C8] flex items-center justify-between gap-3">
          <div class="min-w-0">
            <p class="text-[10.5px] font-bold uppercase tracking-wider text-[#9A330B]">
              Recorrido activo · {routeMetrics.distanceKm.toFixed(1)} km
            </p>
            <p class="text-[13.5px] font-bold text-[#111317] truncate">
              {activeOrigin.shortName} → {activeDestination.shortName}
            </p>
          </div>
          <button
            type="button"
            onclick={() => (activeTab = 'flota')}
            class="w-9 h-9 rounded-full bg-[#F7F4F0] hover:bg-[#CC4F1C] text-[#111317] hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer border border-[#DCD5CC]"
            title="Filtrar vehículos"
          >
            <SlidersHorizontal class="w-4 h-4" />
          </button>
        </div>

        <!-- Floating Carbon Obsidian Bottom Card -->
        <div class="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:w-[430px] z-30 rounded-[28px] bg-[#111317] text-white p-5 shadow-[0_22px_54px_rgba(17,19,23,0.45)] border border-white/15 overflow-hidden">
          <div class="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-[#CC4F1C]/20 blur-2xl pointer-events-none"></div>

          <div class="flex items-center justify-between gap-4 relative z-10">
            <div class="space-y-1">
              <span class="inline-block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F5925B]">
                {rideStatus === 'en_route'
                  ? 'EN CAMINO A TU UBICACIÓN'
                  : selectedVehicle.categoryLabel}
              </span>
              <h3 class="text-[20px] font-extrabold tracking-tight leading-tight text-white">
                {selectedVehicle.name}
              </h3>
              <button
                type="button"
                onclick={() => (activeTab = 'inicio')}
                class="inline-flex items-center gap-1 text-[12.5px] font-semibold text-white/85 hover:text-[#FBB086] transition-colors cursor-pointer"
              >
                Volver al pedido →
              </button>
            </div>

            <div class="w-[155px] h-[82px] rounded-2xl overflow-hidden bg-[#111317] flex items-center justify-center shrink-0">
              <img
                src={selectedVehicle.image}
                alt={selectedVehicle.name}
                style="-webkit-mask-image: radial-gradient(ellipse 68% 66% at 50% 52%, black 48%, transparent 94%); mask-image: radial-gradient(ellipse 68% 66% at 50% 52%, black 48%, transparent 94%);"
                class={`w-full h-full object-contain ${
                  selectedVehicle.imageBg === 'blush' ? 'rounded-xl bg-[#FDF5F0] p-1' : ''
                }`}
              />
            </div>
          </div>

          <div class="mt-4 pt-3.5 border-t border-white/15 flex items-center justify-between gap-3 relative z-10">
            <div>
              <p class="text-[12px] font-medium text-white/75">
                {selectedVehicle.driver.name} · {selectedVehicle.driver.plate}
              </p>
              <p class="text-[18px] font-extrabold tabular-nums text-white">
                {formatARS(routeMetrics.estimatedPrice)}
                <span class="text-[12px] font-semibold text-white/75">
                  · {selectedVehicle.etaMinutes} min
                </span>
              </p>
            </div>

            {#if rideStatus === 'idle'}
              <button
                type="button"
                onclick={handleBookRide}
                class="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#CC4F1C] to-[#B33F11] text-white text-[13px] font-bold hover:from-[#B33F11] hover:to-[#9A330B] shadow-[0_8px_20px_rgba(179,63,17,0.34)] transition-all cursor-pointer"
              >
                Pedir Ahora
              </button>
            {:else}
              <button
                type="button"
                onclick={() => (activeTab = 'inicio')}
                class="px-4 py-2.5 rounded-full bg-white text-[#111317] text-[12px] font-bold hover:bg-[#FDF2EA] transition-colors cursor-pointer"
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
      class="fixed inset-0 z-50 bg-[#111317]/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        transition:scale={{ start: 0.94, duration: 180 }}
        onclick={(e) => e.stopPropagation()}
        class="w-full max-w-[460px] bg-white rounded-[32px] p-6 shadow-2xl border border-[#D8D1C8] space-y-5"
      >
        <div class="flex items-start justify-between">
          <div>
            <span class="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#9A330B]">
              MOVILIDAD LOCAL EXCLUSIVA
            </span>
            <h3 class="text-[22px] font-extrabold text-[#111317] mt-1">
              Truncado<span class="text-[#B33F11]">Go</span> · Pico Truncado
            </h3>
          </div>
          <button
            type="button"
            onclick={() => (showInfoModal = false)}
            class="w-8 h-8 rounded-full bg-[#F7F4F0] border border-[#DCD5CC] flex items-center justify-center text-[#111317] hover:bg-[#111317] hover:text-white transition-colors cursor-pointer"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <p class="text-[13.5px] font-medium text-[#433E39] leading-relaxed">
          Diseñada exclusivamente como la plataforma unificada de traslados de
          <strong class="text-[#111317]">Pico Truncado, Santa Cruz</strong>. Conecta vecinos,
          personal petrolero y visitantes con una flota moderna de vehículos verificados en
          cuestión de minutos.
        </p>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-[20px] bg-[#FDF5F0] border border-[#E7C7B2] p-4">
            <ShieldCheck class="w-5 h-5 text-[#B33F11] mb-2" />
            <p class="text-[13px] font-bold text-[#111317]">Choferes locales</p>
            <p class="text-[11.5px] font-medium text-[#4E433C] mt-0.5">
              100% habilitados con seguimiento GPS.
            </p>
          </div>
          <div class="rounded-[20px] bg-[#F7F4F0] border border-[#DCD5CC] p-4">
            <Wind class="w-5 h-5 text-[#111317] mb-2" />
            <p class="text-[13px] font-bold text-[#111317]">Tarifa transparente</p>
            <p class="text-[11.5px] font-medium text-[#4B4640] mt-0.5">
              Sin recargos sorpresa por clima patagónico.
            </p>
          </div>
        </div>

        <button
          type="button"
          onclick={() => (showInfoModal = false)}
          class="w-full py-3.5 rounded-full bg-gradient-to-r from-[#CC4F1C] to-[#B33F11] text-white text-[13.5px] font-bold hover:from-[#B33F11] hover:to-[#9A330B] shadow-[0_8px_20px_rgba(179,63,17,0.28)] transition-all cursor-pointer"
        >
          Entendido
        </button>
      </div>
    </div>
  {/if}
</div>
