/**
 * Links the slides and the teacher notes when both are open in this browser, with no internet needed.
 * The slides say where they are; the notes window passes clicker keys on, so it works whichever window has focus.
 */
export type NotesMessage = { at: string } | { hello: true } | { bye: true } | { key: string }

export function openNotesChannel(onMessage: (m: NotesMessage) => void) {
  const channel = new BroadcastChannel('astro-notes')
  channel.onmessage = (e: MessageEvent<NotesMessage>) => onMessage(e.data)
  return { send: (m: NotesMessage) => channel.postMessage(m), close: () => channel.close() }
}

/** Keys that drive the slides and quizzes. */
export const SLIDE_KEYS = ['ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp', ' ', 'Enter', 'Backspace', 'r', 'R', '1', '2', '3', '4']

export function openNotesWindow(topicId: string, slide: number) {
  window.open(`${location.href.split('#')[0]}#/notes/${topicId}/${slide}`, 'tasc-notes', 'popup,width=980,height=720')
}
