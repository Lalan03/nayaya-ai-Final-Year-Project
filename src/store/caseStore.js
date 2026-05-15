import { create } from 'zustand'

const useCaseStore = create((set) => ({
  
  cases: [
    {
      id: 1,
      title: 'Contract Dispute',
      court: 'Delhi High Court',
      status: 'Open',
    },

    {
      id: 2,
      title: 'Cyber Crime Investigation',
      court: 'Mumbai Sessions Court',
      status: 'Pending',
    },
  ],

  addCase: (newCase) =>
    set((state) => ({
      cases: [...state.cases, newCase],
    })),

  removeCase: (id) =>
    set((state) => ({
      cases: state.cases.filter(
        (item) => item.id !== id
      ),
    })),
}))

export default useCaseStore