export default defineEventHandler(async (event) => {
  const body = await readBody<{ message?: unknown }>(event)
  const message = typeof body?.message === 'string' ? body.message.trim() : ''

  if (!message || message.length > 300) {
    throw createError({ statusCode: 400, statusMessage: 'Message must be 1-300 characters.' })
  }

  return { answer: answerFor(message) }
})
