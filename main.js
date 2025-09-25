
import React from "https://esm.sh/react@18";
import ReactDOM from "https://esm.sh/react-dom@18/client";

function App() {
  return (
    <div className='max-w-4xl mx-auto py-12 px-6'>
      <h1 className='text-4xl font-bold mb-8 text-emerald-600'>VapeLux</h1>
      <p className='mb-6 text-gray-700'>Scopri la nostra selezione di sigarette elettroniche e dispositivi.</p>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        <div className='bg-white rounded-xl shadow p-4'>
          <img className='h-40 w-full object-cover rounded mb-4' src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80' alt='Prodotto 1' />
          <h2 className='font-semibold text-lg'>NEO Pod Starter Kit</h2>
          <p className='text-sm text-gray-500 mb-2'>Compatto e potente. Perfetto per iniziare.</p>
          <div className='font-bold text-emerald-600'>€34,99</div>
        </div>
        <div className='bg-white rounded-xl shadow p-4'>
          <img className='h-40 w-full object-cover rounded mb-4' src='https://images.unsplash.com/photo-1582719478184-7a3a8b6cf2d3?auto=format&fit=crop&w=800&q=80' alt='Prodotto 2' />
          <h2 className='font-semibold text-lg'>CloudMaster Pro</h2>
          <p className='text-sm text-gray-500 mb-2'>Controllo aria e grandi nuvole.</p>
          <div className='font-bold text-emerald-600'>€59,90</div>
        </div>
        <div className='bg-white rounded-xl shadow p-4'>
          <img className='h-40 w-full object-cover rounded mb-4' src='https://images.unsplash.com/photo-1612874741032-0f9a0a1f4a79?auto=format&fit=crop&w=800&q=80' alt='Prodotto 3' />
          <h2 className='font-semibold text-lg'>SlimBar Disposable</h2>
          <p className='text-sm text-gray-500 mb-2'>Monouso pratico in vari aromi.</p>
          <div className='font-bold text-emerald-600'>€12,50</div>
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
