import axios from 'axios';
import type { Artwork } from './types';

const BASE = 'https://api.artic.edu/api/v1/artworks';

export async function fetchArtworks(page = 1, limit = 10) {
  const fields = [
    'id', 'title', 'place_of_origin',
    'artist_display', 'inscriptions',
    'date_start', 'date_end'
  ].join(',');

  const res = await axios.get(BASE, {
    params: { page, limit, fields }
  });

  const data = res.data;
  return {
    artworks: (data.data ?? []) as Artwork[],
    pagination: data.pagination ?? {}
  };
}
