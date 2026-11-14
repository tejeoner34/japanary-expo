import { AiResponse, ExampleSentence, SearchResult } from '@/dictionary/models/searchResult';
import { DictionaryDataSource } from './dictionaryDataSource';
import { SAMPLE_SENTENCES_MOCK, WORD_QUERY_MOCK } from '@/dictionary/mocks/dictionary.mocks';

const AI_NOT_AVAILABLE = 'AI features are only available in the web app for now.';

export class DictionaryDSMockImpl implements DictionaryDataSource {
  searchMeaningInJapaneseAi(): Promise<AiResponse> {
    return Promise.resolve(AI_NOT_AVAILABLE);
  }
  searchCompareWords(): Promise<AiResponse> {
    return Promise.resolve(AI_NOT_AVAILABLE);
  }
  searchAi(): Promise<AiResponse> {
    return Promise.resolve(AI_NOT_AVAILABLE);
  }
  searchSampleSenteces(): Promise<ExampleSentence[]> {
    return Promise.resolve(SAMPLE_SENTENCES_MOCK);
  }
  searchWord(): Promise<SearchResult[]> {
    return Promise.resolve(WORD_QUERY_MOCK);
  }
}
