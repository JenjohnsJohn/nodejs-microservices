export async function product(id, catalog, ratings) {
  if(typeof id !== 'string' || !/^[a-z0-9-]{1,48}$/.test(id)) return {status:400}
  const [item, score] = await Promise.allSettled(
    [catalog,ratings].map(fn => Promise.resolve().then(() => fn(id))))
  if(item.status === 'rejected') return {status:503}
  if(item.value == null) return {status:404}
  const rating = Number.isFinite(score.value) && score.value >= 0 && score.value <= 5
    ? score.value : null
  return {status:200, name:item.value, rating}
}
