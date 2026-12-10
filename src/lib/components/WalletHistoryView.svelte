<script lang="ts">
  import { slide } from 'svelte/transition';
  import {
    MapPin,
    Plus,
    CreditCard,
    Wallet,
    Banknote,
    QrCode,
    Check,
    TrendingDown,
    ShieldCheck
  } from 'lucide-svelte';
  import { formatARS, formatARSExact, type TripRecord } from '$lib/data/picoTruncado';

  interface Props {
    balance: number;
    onAddFunds: (amount: number) => void;
    trips: TripRecord[];
    activePayment: string;
    onChangePayment: (method: string) => void;
  }

  let { balance, onAddFunds, trips, activePayment, onChangePayment }: Props = $props();

  let showTopUp = $state(false);

  const PAYMENT_OPTIONS = [
    { id: 'Saldo TruncadoGo', label: 'Saldo TruncadoGo', sub: 'Débito instantáneo sin comisión', icon: 'wallet' },
    { id: 'Mastercard •• 4821', label: 'Mastercard •• 4821', sub: 'Banco Santa Cruz', icon: 'card' },
    { id: 'Mercado Pago QR', label: 'Mercado Pago', sub: 'Transferencia / QR al bajar', icon: 'qr' },
    { id: 'Efectivo', label: 'Efectivo (ARS)', sub: 'Pago directo al chofer', icon: 'cash' }
  ] as const;

  const totalSpent = $derived(trips.reduce((acc, t) => acc + t.amount, 0));
</script>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
  <!-- Left Column: Profile + High-Contrast Obsidian Card -->
  <div class="lg:col-span-5 bg-white rounded-[32px] border border-[#DED8D0] shadow-[0_14px_40px_rgba(17,19,23,0.06)] p-6 space-y-6">
    <!-- Profile Header -->
    <div class="flex flex-col items-center text-center pt-2">
      <div class="w-20 h-20 rounded-full bg-[#FDF5F0] border-4 border-white shadow-md ring-1 ring-[#EBB897] flex items-center justify-center text-2xl font-extrabold text-[#111317] mb-3">
        VS
      </div>
      <h2 class="text-[22px] font-extrabold tracking-tight text-[#111317]">
        Valentín Sosa
      </h2>
      <p class="inline-flex items-center gap-1 text-xs font-semibold text-[#4B4640] mt-1">
        <MapPin class="w-3.5 h-3.5 text-[#B33F11]" />
        Pico Truncado, Santa Cruz
      </p>
    </div>

    <!-- Payment Method Header -->
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-[15px] font-bold text-[#111317]">Método de Pago</h3>
        <button
          type="button"
          onclick={() => (showTopUp = !showTopUp)}
          class="inline-flex items-center gap-1 text-xs font-bold text-[#9A330B] hover:text-[#111317] transition-colors cursor-pointer"
        >
          <Plus class="w-3.5 h-3.5" />
          Cargar Saldo
        </button>
      </div>

      <!-- Carbon Obsidian Luxury Card -->
      <div class="relative rounded-[26px] bg-gradient-to-br from-[#1B1E24] via-[#111317] to-[#0A0C0F] text-white p-6 overflow-hidden shadow-[0_16px_38px_rgba(17,19,23,0.28)] border border-white/12">
        <div class="absolute -right-8 -top-10 w-44 h-44 rounded-full bg-[#CC4F1C]/26 blur-2xl pointer-events-none"></div>
        <div class="absolute left-6 -bottom-12 w-36 h-36 rounded-full bg-[#F5925B]/12 blur-2xl pointer-events-none"></div>

        <div class="flex items-center justify-between mb-8 relative z-10">
          <div class="flex items-center">
            <span class="w-7 h-7 rounded-full bg-[#CC4F1C]"></span>
            <span class="w-7 h-7 rounded-full bg-[#F5925B]/95 -ml-2.5"></span>
          </div>
          <span class="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FBB086]">
            TruncadoGo Pass
          </span>
        </div>

        <div class="flex items-end justify-between gap-2 relative z-10">
          <div>
            <p class="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/70 mb-1">
              Titular
            </p>
            <p class="text-xs font-bold tracking-wider uppercase text-white">
              VALENTÍN SOSA
            </p>
          </div>
          <div class="text-right">
            <p class="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/70 mb-1">
              Saldo disponible
            </p>
            <p class="text-[21px] font-extrabold tracking-tight tabular-nums text-white">
              {formatARSExact(balance)}
            </p>
          </div>
        </div>
      </div>

      <!-- Quick Top-Up Drawer -->
      {#if showTopUp}
        <div
          transition:slide={{ duration: 200 }}
          class="rounded-[20px] bg-[#FDF5F0] border border-[#EBB897] p-3.5 space-y-2.5"
        >
          <p class="text-[11px] font-bold text-[#9A330B] uppercase tracking-wider">
            Recarga rápida vía Mercado Pago / CBU
          </p>
          <div class="grid grid-cols-3 gap-2">
            {#each [10000, 25000, 50000] as amt (amt)}
              <button
                type="button"
                onclick={() => {
                  onAddFunds(amt);
                  showTopUp = false;
                }}
                class="py-2 rounded-xl bg-white border border-[#E7C7B2] text-[#111317] text-xs font-bold hover:bg-[#CC4F1C] hover:border-[#CC4F1C] hover:text-white transition-colors shadow-xs cursor-pointer tabular-nums"
              >
                +{formatARS(amt)}
              </button>
            {/each}
          </div>
        </div>
      {/if}

      <!-- Selectable Payment Methods -->
      <div class="space-y-2 pt-1">
        {#each PAYMENT_OPTIONS as opt (opt.id)}
          {@const selected = activePayment === opt.id}
          <button
            type="button"
            onclick={() => onChangePayment(opt.id)}
            class={`w-full flex items-center justify-between p-3 rounded-[18px] border transition-all text-left cursor-pointer ${
              selected
                ? 'bg-[#FDF2EA] border-[#CC4F1C]'
                : 'bg-white border-[#DDD6CD] hover:border-[#CC4F1C]/60'
            }`}
          >
            <div class="flex items-center gap-3">
              <div
                class={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  selected ? 'bg-[#111317] text-[#F5925B]' : 'bg-[#F4F0EB] text-[#111317]'
                }`}
              >
                {#if opt.icon === 'wallet'}
                  <Wallet class="w-4 h-4" />
                {:else if opt.icon === 'card'}
                  <CreditCard class="w-4 h-4" />
                {:else if opt.icon === 'qr'}
                  <QrCode class="w-4 h-4" />
                {:else}
                  <Banknote class="w-4 h-4" />
                {/if}
              </div>
              <div>
                <p class="text-[13.5px] font-bold text-[#111317]">{opt.label}</p>
                <p class="text-[11.5px] font-medium text-[#4B4640]">{opt.sub}</p>
              </div>
            </div>
            {#if selected}
              <span class="w-5 h-5 rounded-full bg-[#CC4F1C] text-white flex items-center justify-center">
                <Check class="w-3 h-3 stroke-[3]" />
              </span>
            {/if}
          </button>
        {/each}
      </div>
    </div>
  </div>

  <!-- Right Column: Clean Trip History & Summary -->
  <div class="lg:col-span-7 space-y-5">
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="bg-white border border-[#DED8D0] rounded-[24px] p-5 shadow-2xs">
        <p class="text-[11px] font-bold uppercase tracking-wider text-[#554F49]">
          Viajes realizados
        </p>
        <p class="text-[28px] font-extrabold text-[#111317] mt-1 tabular-nums">
          {trips.length}
        </p>
        <p class="text-[11.5px] font-medium text-[#4B4640] mt-0.5">En Pico Truncado</p>
      </div>

      <div class="bg-[#FDF5F0] border border-[#E5CEBF] rounded-[24px] p-5 shadow-2xs">
        <p class="text-[11px] font-bold uppercase tracking-wider text-[#9A330B]">
          Total del mes
        </p>
        <p class="text-[28px] font-extrabold text-[#111317] mt-1 tabular-nums">
          {formatARS(totalSpent)}
        </p>
        <p class="text-[11.5px] font-semibold text-[#9A330B] mt-0.5 inline-flex items-center gap-1">
          <TrendingDown class="w-3 h-3" />
          Sin tarifa dinámica
        </p>
      </div>

      <div class="bg-[#111317] text-white rounded-[24px] p-5 border border-white/12 relative overflow-hidden shadow-sm">
        <div class="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-[#CC4F1C]/26 blur-xl pointer-events-none"></div>
        <p class="text-[11px] font-bold uppercase tracking-wider text-white/75">
          Nivel Pasajero
        </p>
        <p class="text-[24px] font-extrabold mt-1 text-white">Truncado VIP</p>
        <p class="text-[11.5px] text-[#FBB086] mt-1 inline-flex items-center gap-1 font-bold">
          <ShieldCheck class="w-3.5 h-3.5" />
          Prioridad garantizada
        </p>
      </div>
    </div>

    <!-- Trip History Card -->
    <div class="bg-white rounded-[32px] border border-[#DED8D0] shadow-[0_14px_40px_rgba(17,19,23,0.05)] p-6">
      <div class="flex items-center justify-between mb-5">
        <div>
          <h3 class="text-[18px] font-extrabold tracking-tight text-[#111317]">
            Historial de Viajes
          </h3>
          <p class="text-xs font-medium text-[#4B4640]">
            Movimientos recientes en tu cuenta local
          </p>
        </div>
        <span class="text-xs font-bold text-[#9A330B] bg-[#FDF2EA] border border-[#EBB897] px-3 py-1.5 rounded-full">
          Diciembre 2026
        </span>
      </div>

      <div class="divide-y divide-[#ECE6DF]">
        {#each trips as trip (trip.id)}
          <div class="py-4 first:pt-1 last:pb-1 flex items-center justify-between gap-4 hover:bg-[#FAF7F3] -mx-3 px-3 rounded-2xl transition-colors">
            <div class="min-w-0">
              <p class="text-[14.5px] font-bold text-[#111317]">{trip.dateLabel}</p>
              <p class="text-[12.5px] font-medium text-[#4B4640] truncate mt-0.5">
                {trip.vehicleName} · {trip.duration} · {trip.route}
              </p>
            </div>
            <div class="text-right shrink-0">
              <p class="text-[15.5px] font-extrabold text-[#111317] tabular-nums">
                -{formatARS(trip.amount)}
              </p>
              <p class="text-[11px] font-semibold text-[#554F49]">
                {trip.paymentMethod}
              </p>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>
