import { create } from 'zustand'
import type { Patient, DraftPatient } from '../types/index'

type PatientStore = {
    patients: Patient[];
    addPatient: (data: DraftPatient) => void;
}
export const usePatientStore = create<PatientStore>(() => ({
    patients: [],
    addPatient: (data) => {
        console.log(data);
    }
}))