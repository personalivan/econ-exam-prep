import type { TopicContent } from '../types';
import { TOPICS_ECON_1 } from './topicsEcon1';
import { TOPICS_ECON_2 } from './topicsEcon2';
import { TOPICS_ECON_3 } from './topicsEcon3';
import { TOPICS_MGMT } from './topicsMgmt';
import { TOPICS_FIN } from './topicsFin';

export const TOPICS: TopicContent[] = [
  ...TOPICS_ECON_1,
  ...TOPICS_ECON_2,
  ...TOPICS_ECON_3,
  ...TOPICS_MGMT,
  ...TOPICS_FIN,
].sort((a, b) => a.id - b.id);
