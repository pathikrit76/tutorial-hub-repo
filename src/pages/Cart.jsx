import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { savePurchasedTutorial } from '../utils/firebaseHelpers';
import { ArrowLeft, CreditCard, Smartphone, ShieldCheck, CheckCircle } from 'lucide-react';

function Cart() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, userRole } = useAuth();
  const tutorial = location.state?.tutorial;
  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [paymentStatus, setPaymentStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const price = tutorial?.price !== undefined && tutorial?.price !== null
    ? Number(tutorial.price).toFixed(2)
    : '9.99';

  const handleBack = () => {
    if (location.state?.from) {
      navigate(location.state.from);
      return;
    }
    navigate('/tutorials');
  };

  const handlePayment = () => {
    if (!tutorial) return;

    if (!currentUser) {
      navigate('/login', {
        state: {
          next: '/cart',
          nextState: { tutorial }
        }
      });
      return;
    }

    setLoading(true);
    setPaymentStatus('');
    setTimeout(async () => {
      setLoading(false);
      setPaymentStatus('success');

      if (currentUser && tutorial?.id) {
        try {
          await savePurchasedTutorial(currentUser.uid, tutorial.id, userRole);
        } catch (error) {
          console.error('Error saving purchased tutorial:', error);
        }
      }
    }, 1200);
  };

  if (!tutorial) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="card p-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Cart is empty</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Select a premium tutorial from the tutorials page to start checkout.
          </p>
          <button
            onClick={() => navigate('/tutorials')}
            className="btn btn-primary"
          >
            Browse Tutorials
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button
        onClick={handleBack}
        className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
      >
        <ArrowLeft size={16} /> Back to tutorials
      </button>

      <div className="card space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide">Premium checkout</p>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{tutorial.title}</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-300">Secure your premium access and unlock the full tutorial.</p>
          </div>
          <div className="rounded-3xl bg-primary-50 dark:bg-primary-900 px-5 py-4 text-center">
            <p className="text-sm text-primary-700 dark:text-white">Total</p>
            <p className="text-4xl font-semibold text-gray-900 dark:text-white">${price}</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <section className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Payment options</h2>
              <div className="grid gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedMethod('upi')}
                  className={`w-full rounded-2xl border p-4 text-left transition ${selectedMethod === 'upi' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900' : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900'} `}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">UPI</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Google Pay, PhonePe, Paytm, BHIM</p>
                    </div>
                    <Smartphone size={24} className="text-primary-600 dark:text-primary-300" />
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMethod('debit')}
                  className={`w-full rounded-2xl border p-4 text-left transition ${selectedMethod === 'debit' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900' : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900'} `}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">Debit card</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Visa, Mastercard, Rupay</p>
                    </div>
                    <CreditCard size={24} className="text-primary-600 dark:text-primary-300" />
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMethod('credit')}
                  className={`w-full rounded-2xl border p-4 text-left transition ${selectedMethod === 'credit' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900' : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900'} `}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">Credit card</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Visa, Mastercard, Amex</p>
                    </div>
                    <CreditCard size={24} className="text-primary-600 dark:text-primary-300" />
                  </div>
                </button>
              </div>
            </div>

            <div className="rounded-3xl bg-gray-50 dark:bg-gray-900 p-5 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="text-primary-600 dark:text-primary-300" />
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">Safe and secure checkout</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Your payment information is protected and never shared.</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center justify-between">
                  <span>Course</span>
                  <span>{tutorial.title}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Amount</span>
                  <span>${price}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Payment method</span>
                  <span className="capitalize">{selectedMethod}</span>
                </div>
              </div>
            </div>
          </section>

          <aside className="space-y-4 rounded-3xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-primary-50 dark:bg-primary-900 p-3">
                <CheckCircle className="text-primary-600 dark:text-primary-200" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Ready to complete your purchase</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{tutorial.isPremium ? 'Premium course access' : 'Tutorial access'}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
                <p className="text-sm text-gray-500 dark:text-gray-400">Selected item</p>
                <p className="font-semibold text-gray-900 dark:text-white mt-2">{tutorial.title}</p>
              </div>
              <div className="rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
                <p className="text-sm text-gray-500 dark:text-gray-400">Total due</p>
                <p className="text-3xl font-semibold text-gray-900 dark:text-white mt-2">${price}</p>
              </div>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full btn btn-primary disabled:opacity-50"
            >
              {loading ? 'Processing payment...' : 'Pay securely'}
            </button>

            {paymentStatus === 'success' && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 animate-fadeIn">
                {/* Fullscreen Balloon Celebration Background */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  <div className="balloon absolute bottom-[-100px] left-[5%] animate-floatUp" style={{ animationDelay: '0s' }}>🎈</div>
                  <div className="balloon absolute bottom-[-100px] left-[15%] animate-floatUp" style={{ animationDelay: '2.5s' }}>🎈</div>
                  <div className="balloon absolute bottom-[-100px] left-[25%] animate-floatUp" style={{ animationDelay: '0.8s' }}>🎈</div>
                  <div className="balloon absolute bottom-[-100px] left-[40%] animate-floatUp" style={{ animationDelay: '3.2s' }}>🎈</div>
                  <div className="balloon absolute bottom-[-100px] left-[55%] animate-floatUp" style={{ animationDelay: '1.2s' }}>🎈</div>
                  <div className="balloon absolute bottom-[-100px] left-[70%] animate-floatUp" style={{ animationDelay: '2.0s' }}>🎈</div>
                  <div className="balloon absolute bottom-[-100px] left-[85%] animate-floatUp" style={{ animationDelay: '0.4s' }}>🎈</div>
                  <div className="balloon absolute bottom-[-100px] left-[93%] animate-floatUp" style={{ animationDelay: '3.8s' }}>🎈</div>
                  
                  {/* Confetti particles falling */}
                  <div className="confetti absolute top-[-20px] left-[10%] animate-confettiFall" style={{ animationDelay: '0.2s', backgroundColor: '#ef4444' }}></div>
                  <div className="confetti absolute top-[-20px] left-[20%] animate-confettiFall" style={{ animationDelay: '1.2s', backgroundColor: '#3b82f6' }}></div>
                  <div className="confetti absolute top-[-20px] left-[35%] animate-confettiFall" style={{ animationDelay: '0.5s', backgroundColor: '#10b981' }}></div>
                  <div className="confetti absolute top-[-20px] left-[50%] animate-confettiFall" style={{ animationDelay: '2.2s', backgroundColor: '#f59e0b' }}></div>
                  <div className="confetti absolute top-[-20px] left-[65%] animate-confettiFall" style={{ animationDelay: '0.9s', backgroundColor: '#ec4899' }}></div>
                  <div className="confetti absolute top-[-20px] left-[78%] animate-confettiFall" style={{ animationDelay: '1.7s', backgroundColor: '#8b5cf6' }}></div>
                  <div className="confetti absolute top-[-20px] left-[90%] animate-confettiFall" style={{ animationDelay: '0.1s', backgroundColor: '#06b6d4' }}></div>
                </div>

                {/* Modal Card */}
                <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 max-w-md w-full text-center relative shadow-2xl border border-gray-100 dark:border-gray-700 animate-scaleUp z-10">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-300 rounded-full mb-6">
                    <svg className="w-10 h-10 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>

                  <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Congratulations!</h2>
                  <p className="text-gray-600 dark:text-gray-300 mt-2 font-medium">
                    You have successfully purchased this course
                  </p>
                  <p className="text-primary-600 dark:text-primary-400 font-bold mt-4 text-xl leading-snug">
                    {tutorial.title}
                  </p>

                  <div className="flex flex-col gap-3 pt-6">
                    <button
                      onClick={() => navigate(`/tutorial/${tutorial.id}`)}
                      className="w-full py-3 rounded-2xl bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold text-center transition-all duration-200 transform hover:scale-102 active:scale-98 shadow-lg shadow-green-500/25 animate-pulse"
                    >
                      Start Learning Now
                    </button>
                    <button
                      onClick={() => navigate('/learning')}
                      className="w-full py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-semibold text-center transition-all duration-200 transform hover:scale-102 active:scale-98"
                    >
                      Go to My Learning
                    </button>
                  </div>
                </div>
              </div>
            )}

            {!currentUser && (
              <div className="rounded-2xl border border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/50 p-4 text-blue-800 dark:text-blue-200">
                <p className="font-semibold">Login required</p>
                <p className="text-sm">Sign in to complete checkout and unlock the tutorial.</p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Cart;
