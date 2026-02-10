import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import BookingForm from './components/BookingForm';

export default function Home() {
  return (
    <MantineProvider
      defaultColorScheme="dark"
      theme={{
        primaryColor: 'blue',
        primaryShade: { dark: 5 },
        fontFamily:
          'var(--font-geist-sans), system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        defaultRadius: 'md',
        components: {
          TextInput: {
            defaultProps: {
              radius: 'md',
              size: 'md',
            },
          },
          NumberInput: {
            defaultProps: {
              radius: 'md',
              size: 'md',
            },
          },
          Textarea: {
            defaultProps: {
              radius: 'md',
              size: 'md',
            },
          },
          Button: {
            defaultProps: {
              radius: 'md',
              size: 'md',
            },
          },
        },
      }}
    >
      <Notifications position="top-right" />
      <main className="min-h-screen py-10 px-4 bg-transparent text-[var(--text-primary)]">
        <div className="max-w-6xl mx-auto">
          <header className="mb-10 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Office Administrator
              </p>
              <h1 className="mt-1 text-3xl font-semibold text-slate-50">
                Booking dashboard
              </h1>
            </div>
          </header>

          <BookingForm />
        </div>
      </main>
    </MantineProvider>
  );
}