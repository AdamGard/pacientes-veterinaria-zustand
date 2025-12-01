
export type Patient = {
    id: string;
    name: string;
    careTaker: string;
    email: string;
    date: string;
    symptoms: string;
}

export type DraftPatient = Omit<Patient, 'id'>;