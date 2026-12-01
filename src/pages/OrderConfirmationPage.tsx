import { CheckCircle2, Printer } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from '../components/ResilientImage';

export function OrderConfirmationPage() {
  const { lastOrder, orders, navigateTo } = useStore();
  const order = lastOrder ?? orders[0];

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-4xl text-[#141414]">No Recent Order Found</h1>
        <button
          type="button"
          onClick={() => navigateTo('collections', { category: 'all', brand: 'all' })}
          className="px-6 py-3 bg-[#C8102E] text-white text-xs uppercase tracking-wider font-semibold"
        >
          Return to Storefront
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[880px] mx-auto px-4 sm:px-8 py-14 lg:py-20 space-y-10">
      <div className="text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#FFF5F6] border border-[#C8102E]/30 flex items-center justify-center text-[#C8102E]">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#C8102E] font-semibold">
          Order {order.orderNumber} Confirmed — Preparing Shipment
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141414]">
          Thank You, {order.shippingAddress.fullName}
        </h1>
        <p className="text-sm sm:text-base text-[#4A4A4A] max-w-lg mx-auto leading-relaxed">
          Your formulations are being packed at our central dispatch. Confirmation has been
          generated for{' '}
          <span className="font-semibold text-[#141414]">{order.shippingAddress.email}</span>.
        </p>
      </div>

      <div className="bg-white border border-[#E5E5E5] p-6 sm:p-10 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b border-[#E5E5E5] text-sm">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#6E6E6E]">Order Reference</p>
            <p className="mt-1 font-semibold text-[#141414] tabular-nums">{order.orderNumber}</p>
            <p className="text-xs text-[#6E6E6E] mt-0.5">{order.createdAt}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#6E6E6E]">Delivery Destination</p>
            <p className="mt-1 text-[#141414]">{order.shippingAddress.line1}</p>
            <p className="text-xs text-[#4A4A4A]">
              {order.shippingAddress.city} {order.shippingAddress.postalCode}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#6E6E6E]">Payment Method</p>
            <p className="mt-1 font-semibold text-[#141414]">{order.paymentMethod}</p>
            <p className="text-xs text-[#C8102E] font-semibold mt-0.5">{order.status}</p>
          </div>
        </div>

        <ul className="divide-y divide-[#E5E5E5]">
          {order.items.map((item) => (
            <li key={`${item.productId}-${item.variantSize}`} className="py-4 flex items-center gap-4">
              <div className="w-16 h-16 shrink-0 bg-[#F7F7F7] border border-[#E5E5E5] overflow-hidden">
                <ResilientImage
                  src={item.image}
                  alt={item.productName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C8102E]">
                  {item.brandName}
                </p>
                <p className="font-medium text-[#141414]">{item.productName}</p>
                <p className="text-xs text-[#6E6E6E] tabular-nums">
                  {item.variantSize} · Qty {item.quantity}
                </p>
              </div>
              <p className="font-semibold text-[#141414] tabular-nums">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </li>
          ))}
        </ul>

        {order.samples.length > 0 && (
          <div className="p-4 bg-[#F7F7F7] text-xs text-[#4A4A4A]">
            <span className="uppercase tracking-wider text-[#6E6E6E] font-semibold mr-2">
              Included Samples:
            </span>
            <span>{order.samples.join(' · ')}</span>
          </div>
        )}

        <div className="pt-4 border-t border-[#E5E5E5] space-y-2 text-sm max-w-xs ml-auto">
          <div className="flex justify-between text-[#4A4A4A]">
            <span>Subtotal</span>
            <span className="tabular-nums">${order.subtotal.toFixed(2)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-[#C8102E] font-medium">
              <span>Privilege Discount</span>
              <span className="tabular-nums">−${order.discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-[#4A4A4A]">
            <span>Shipping</span>
            <span className="tabular-nums">
              {order.shippingCost === 0 ? 'Complimentary' : `$${order.shippingCost.toFixed(2)}`}
            </span>
          </div>
          <div className="flex justify-between text-[#4A4A4A]">
            <span>Tax</span>
            <span className="tabular-nums">${order.tax.toFixed(2)}</span>
          </div>
          <div className="pt-2 border-t border-[#E5E5E5] flex justify-between font-semibold text-base text-[#141414]">
            <span>Total Paid</span>
            <span className="tabular-nums">${order.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => window.print()}
          className="px-6 py-3 border border-[#E5E5E5] bg-white text-xs uppercase tracking-[0.16em] font-semibold text-[#141414] inline-flex items-center gap-2 hover:border-[#141414]"
        >
          <Printer className="w-4 h-4" />
          <span>Print Receipt</span>
        </button>
        <button
          type="button"
          onClick={() => navigateTo('account')}
          className="px-6 py-3 border border-[#E5E5E5] bg-white text-xs uppercase tracking-[0.16em] font-semibold text-[#141414] hover:border-[#141414]"
        >
          View Order History
        </button>
        <button
          type="button"
          onClick={() => navigateTo('collections', { category: 'all', brand: 'all' })}
          className="px-7 py-3 bg-[#C8102E] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#A00C24]"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
