import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  getDoc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore'
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage'
import { db, storage } from './firebase'

const projectsCol = collection(db, 'projects')

export async function getAllProjects() {
  const q = query(projectsCol, orderBy('createdAt', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function getProject(id) {
  const snap = await getDoc(doc(db, 'projects', id))
  if (!snap.exists()) return null
  return { id: snap.id, ...snap.data() }
}

export async function createProject(data) {
  return addDoc(projectsCol, {
    ...data,
    createdAt: serverTimestamp(),
  })
}

export async function updateProject(id, data) {
  return updateDoc(doc(db, 'projects', id), data)
}

export async function deleteProject(id) {
  return deleteDoc(doc(db, 'projects', id))
}

// Uploads a single image file under projects/{projectId}/{filename} and
// returns its public download URL.
export async function uploadProjectImage(projectId, file) {
  const path = `projects/${projectId}/${Date.now()}-${file.name}`
  const storageRef = ref(storage, path)
  await uploadBytes(storageRef, file)
  const url = await getDownloadURL(storageRef)
  return { url, path }
}

export async function deleteProjectImage(path) {
  try {
    await deleteObject(ref(storage, path))
  } catch (e) {
    // Non-fatal — image may already be gone.
    console.warn('Could not delete image', path, e)
  }
}
