export function getRankColor(rank = '') {
  const r = rank.toLowerCase()
  if (r.includes('legendary grandmaster')) return '#ff0000'
  if (r.includes('international grandmaster')) return '#ff3333'
  if (r.includes('grandmaster')) return '#ff0000'
  if (r.includes('international master')) return '#ff8c00'
  if (r.includes('master')) return '#ff8c00'
  if (r.includes('candidate master')) return '#aa00aa'
  if (r.includes('expert')) return '#0000ff'
  if (r.includes('specialist')) return '#03a89e'
  if (r.includes('pupil')) return '#008000'
  if (r.includes('newbie')) return '#808080'
  return '#a98bff'
}

export function getRatingColor(rating = 0) {
  if (rating >= 3000) return '#ff0000'
  if (rating >= 2400) return '#ff0000'
  if (rating >= 2300) return '#ff8c00'
  if (rating >= 2100) return '#ff8c00'
  if (rating >= 1900) return '#aa00aa'
  if (rating >= 1600) return '#0000ff'
  if (rating >= 1400) return '#03a89e'
  if (rating >= 1200) return '#008000'
  return '#808080'
}
