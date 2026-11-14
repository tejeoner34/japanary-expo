import axios from 'axios';
import { AiResponse, ExampleSentence, SearchResult } from '@/dictionary/models/searchResult';
import {
  JishoApiResponse,
  jishoAdapter,
} from '@/dictionary/infrastructure/adapters/jishoAdapter';
import {
  TatoebaApiResponse,
  tatoebaAdapter,
} from '@/dictionary/infrastructure/adapters/tatoebaAdapter';
import { DictionaryDataSource } from './dictionaryDataSource';

const AI_BASE_URL = '/api/dictionary';
const JISHO_PROXY_URL = '/proxy/jisho';
const TATOEBA_PROXY_URL = '/proxy/tatoeba';

export class DictionaryDataSourceImpl implements DictionaryDataSource {
  private sentenceController: AbortController | null = null;
  private wordController: AbortController | null = null;

  async searchSampleSenteces(word: string): Promise<ExampleSentence[]> {
    this.sentenceController?.abort();
    this.sentenceController = new AbortController();
    const response = await axios.get<TatoebaApiResponse>(
      `${TATOEBA_PROXY_URL}?from=jpn&to=eng&query=${encodeURIComponent(word)}`,
      {
        signal: this.sentenceController.signal,
      }
    );
    return tatoebaAdapter(response.data);
  }

  async searchWord(word: string): Promise<SearchResult[]> {
    this.wordController?.abort();
    this.wordController = new AbortController();
    const response = await axios.get<JishoApiResponse>(
      `${JISHO_PROXY_URL}?keyword=${encodeURIComponent(word)}`,
      {
        signal: this.wordController.signal,
      }
    );
    return jishoAdapter(response.data);
  }

  async searchAi(word: string): Promise<AiResponse> {
    try {
      const response = await axios.get<AiResponse>(
        `${AI_BASE_URL}/search-ai?keyword=${encodeURIComponent(word)}`
      );
      return response.data;
    } catch {
      throw new Error('Something went wrong while searching the word');
    }
  }

  async searchCompareWords(words: string[]): Promise<AiResponse> {
    try {
      const response = await axios.post<AiResponse>(`${AI_BASE_URL}/compare-words`, {
        words,
      });
      return response.data;
    } catch (error) {
      console.error('Error comparing words:', error);
      throw new Error('Something went wrong while comparing words');
    }
  }

  async searchMeaningInJapaneseAi(word: string): Promise<AiResponse> {
    try {
      const response = await axios.get<AiResponse>(
        `${AI_BASE_URL}/meaning-in-japanese?keyword=${encodeURIComponent(word)}`
      );
      return response.data;
    } catch (error) {
      console.error('Error searching meaning in Japanese AI:', error);
      throw new Error('Something went wrong while searching meaning in Japanese AI');
    }
  }
}
