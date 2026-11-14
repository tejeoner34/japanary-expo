import { Platform } from 'react-native';
import { DictionaryDataSourceImpl } from '@/dictionary/infrastructure/datas-sources/dictionaryDataSourceImpl';
import { DictionaryDSMockImpl } from '@/dictionary/infrastructure/datas-sources/dictionaryDSMockImpl';
import { DictionaryRepository } from './dictionaryRepository';
import { initializeRepository } from './dictionaryRespositoryImpl';

/**
 * Web (PWA) uses the real datasource backed by the same-origin Netlify
 * proxies and functions. Native builds use the mock until they get a
 * backend strategy.
 */
export const createDefaultDictionaryRepository = (): DictionaryRepository => {
  const useMock = Platform.OS !== 'web';
  return initializeRepository(useMock ? new DictionaryDSMockImpl() : new DictionaryDataSourceImpl());
};
