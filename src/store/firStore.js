import { create } from 'zustand'

const useFirStore = create((set) => ({
  
  firs: [
    {
      id: 1,
      title: 'Cyber Fraud FIR',
      complainant: 'Rahul Sharma',
      date: '15 May 2026',
      status: 'Pending',
    },

    {
      id: 2,
      title: 'Property Dispute FIR',
      complainant: 'Amit Verma',
      date: '12 May 2026',
      status: 'Approved',
    },
  ],

  addFir: (fir) =>
    set((state) => ({
      firs: [...state.firs, fir],
    })),

  removeFir: (id) =>
    set((state) => ({
      firs: state.firs.filter(
        (item) => item.id !== id
      ),
    })),
}))

export default useFirStore