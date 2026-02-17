import dayjs from 'dayjs/esm';

import { IJobHistory, NewJobHistory } from './job-history.model';

export const sampleWithRequiredData: IJobHistory = {
  id: 16459,
};

export const sampleWithPartialData: IJobHistory = {
  id: 31185,
  language: 'gifted settler until',
};

export const sampleWithFullData: IJobHistory = {
  id: 26932,
  startDate: dayjs('2026-02-15T04:39'),
  endDate: dayjs('2026-02-15T09:08'),
  language: 'given consign',
};

export const sampleWithNewData: NewJobHistory = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
