import { useState, useEffect } from "react";
import * as STATIC from "@/data/staticData";

const STORE_KEY = "junction hotel-offline-store";

function getStore() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); }
  catch { return {}; }
}

function setStore(updates) {
  const s = { ...getStore(), ...updates };
  localStorage.setItem(STORE_KEY, JSON.stringify(s));
  window.dispatchEvent(new CustomEvent("junction hotel-update"));
}

function useStoreValue(key, fallback) {
  const [value, setValue] = useState(() => {
    const v = getStore()[key];
    return v !== undefined ? v : fallback;
  });
  useEffect(() => {
    const handler = () => {
      const v = getStore()[key];
      setValue(v !== undefined ? v : fallback);
    };
    window.addEventListener("junction hotel-update", handler);
    return () => window.removeEventListener("junction hotel-update", handler);
  }, []); // fallback is a module-level constant — safe to omit
  return value;
}

function makeMutation(fn) {
  return function useMut() {
    const [isPending, setIsPending] = useState(false);
    const mutate = (args, opts = {}) => {
      setIsPending(true);
      try {
        const result = fn(args);
        setIsPending(false);
        opts.onSuccess?.(result);
      } catch (e) {
        setIsPending(false);
        opts.onError?.(e);
      }
    };
    const mutateAsync = (args, opts) => new Promise((resolve, reject) => {
      mutate(args, { onSuccess: resolve, onError: reject, ...opts });
    });
    return { mutate, mutateAsync, isPending };
  };
}

// ─── Rooms ───────────────────────────────────────────────────────────────────

export function useListRooms() {
  const data = useStoreValue("rooms", STATIC.ROOMS);
  return { data, isLoading: false, error: null };
}

export function useGetRoom(options) {
  const id = options?.pathParams?.id;
  const rooms = useStoreValue("rooms", STATIC.ROOMS);
  const room = rooms.find(r => r.id === id) || rooms[0] || STATIC.ROOMS[0];
  return { data: room, isLoading: false, error: null };
}

export function useGetFeaturedRooms() {
  const rooms = useStoreValue("rooms", STATIC.ROOMS);
  return { data: rooms.filter(r => r.featured), isLoading: false, error: null };
}

export const useUpdateRoom = makeMutation(({ pathParams, data: updates } = {}) => {
  const id = pathParams?.id;
  const rooms = getStore().rooms || STATIC.ROOMS;
  setStore({ rooms: rooms.map(r => r.id === id ? { ...r, ...updates } : r) });
});

// ─── Gallery ─────────────────────────────────────────────────────────────────

export function useListGallery() {
  return { data: STATIC.GALLERY, isLoading: false, error: null };
}

// ─── Events ──────────────────────────────────────────────────────────────────

export function useListEvents() {
  return { data: STATIC.EVENTS, isLoading: false, error: null };
}

// ─── Packages ────────────────────────────────────────────────────────────────

export function useListPackages() {
  return { data: STATIC.PACKAGES, isLoading: false, error: null };
}

// ─── Testimonials ────────────────────────────────────────────────────────────

export function useListTestimonials() {
  return { data: STATIC.TESTIMONIALS, isLoading: false, error: null };
}

// ─── Bookings ────────────────────────────────────────────────────────────────

export function useListBookings() {
  const data = useStoreValue("bookings", STATIC.BOOKINGS);
  return { data, isLoading: false, error: null };
}

export function useCreateBooking({ mutation = {} } = {}) {
  const [isPending, setIsPending] = useState(false);
  const mutate = ({ data: bookingData } = {}) => {
    setIsPending(true);
    setTimeout(() => {
      const ref = `BKZ-${Date.now()}`;
      const existing = getStore().bookings || STATIC.BOOKINGS;
      const newBooking = {
        ...bookingData, id: Date.now(), bookingReference: ref,
        status: "confirmed", createdAt: new Date().toISOString(),
      };
      setStore({ bookings: [...existing, newBooking] });
      setIsPending(false);
      mutation.onSuccess?.({ bookingReference: ref });
    }, 600);
  };
  const mutateAsync = (args) => new Promise((resolve) => {
    setTimeout(() => { mutate(args); resolve({ bookingReference: `BKZ-${Date.now()}` }); }, 600);
  });
  return { mutate, mutateAsync, isPending };
}

// ─── Staff ───────────────────────────────────────────────────────────────────

export function useGetStaffDashboard() {
  return { data: STATIC.STAFF_DASHBOARD, isLoading: false, error: null };
}

export function useListServiceRequests() {
  const data = useStoreValue("serviceRequests", STATIC.SERVICE_REQUESTS);
  return { data, isLoading: false, error: null };
}

export const useUpdateServiceRequest = makeMutation(({ pathParams, data: updates } = {}) => {
  const id = pathParams?.id;
  const requests = getStore().serviceRequests || STATIC.SERVICE_REQUESTS;
  setStore({ serviceRequests: requests.map(r => r.id === id ? { ...r, ...updates } : r) });
});

// ─── Admin Dashboard ─────────────────────────────────────────────────────────

export function useGetAdminDashboard() {
  return { data: STATIC.ADMIN_DASHBOARD, isLoading: false, error: null };
}

// ─── Newsletter ──────────────────────────────────────────────────────────────

export function useSubscribeNewsletter({ mutation = {} } = {}) {
  const [isPending, setIsPending] = useState(false);
  const mutate = () => {
    setIsPending(true);
    setTimeout(() => { setIsPending(false); mutation.onSuccess?.(); }, 400);
  };
  return { mutate, mutateAsync: mutate, isPending };
}

// ─── Settings ────────────────────────────────────────────────────────────────

export function useSettings() {
  const data = useStoreValue("settings", STATIC.DEFAULT_SETTINGS);
  return { data, isLoading: false, error: null };
}

export const useUpdateSettings = makeMutation((updates) => {
  const current = getStore().settings || STATIC.DEFAULT_SETTINGS;
  setStore({ settings: { ...current, ...updates } });
});

// ─── Blog ────────────────────────────────────────────────────────────────────

export function useBlogPosts(params = {}) {
  const all = useStoreValue("blogPosts", STATIC.BLOG_POSTS);
  let posts = [...all];
  if (params.published !== undefined) posts = posts.filter(p => p.published === params.published);
  if (params.featured !== undefined) posts = posts.filter(p => p.featured === params.featured);
  return { data: posts, isLoading: false, error: null };
}

export function useBlogPost(id) {
  const all = useStoreValue("blogPosts", STATIC.BLOG_POSTS);
  return { data: all.find(p => p.id === id), isLoading: false, error: null };
}

export const useCreatePost = makeMutation((postData) => {
  const posts = getStore().blogPosts || STATIC.BLOG_POSTS;
  const newPost = { ...postData, id: Date.now(), publishedAt: new Date().toISOString().split("T")[0], published: true, featured: false };
  setStore({ blogPosts: [...posts, newPost] });
  return newPost;
});

export const useUpdatePost = makeMutation(({ id, ...updates }) => {
  const posts = getStore().blogPosts || STATIC.BLOG_POSTS;
  setStore({ blogPosts: posts.map(p => p.id === id ? { ...p, ...updates } : p) });
});

export const useDeletePost = makeMutation(({ id }) => {
  const posts = getStore().blogPosts || STATIC.BLOG_POSTS;
  setStore({ blogPosts: posts.filter(p => p.id !== id) });
});

// ─── FAQ ─────────────────────────────────────────────────────────────────────

export function useFaqs(params = {}) {
  const all = useStoreValue("faqs", STATIC.FAQS);
  let faqs = [...all];
  if (params.active !== undefined) faqs = faqs.filter(f => f.active === params.active);
  if (params.category) faqs = faqs.filter(f => f.category === params.category);
  return { data: faqs, isLoading: false, error: null };
}

export const useCreateFaq = makeMutation((faqData) => {
  const faqs = getStore().faqs || STATIC.FAQS;
  const newFaq = { ...faqData, id: Date.now(), active: true, sortOrder: faqs.length + 1 };
  setStore({ faqs: [...faqs, newFaq] });
  return newFaq;
});

export const useUpdateFaq = makeMutation(({ id, ...updates }) => {
  const faqs = getStore().faqs || STATIC.FAQS;
  setStore({ faqs: faqs.map(f => f.id === id ? { ...f, ...updates } : f) });
});

export const useDeleteFaq = makeMutation(({ id }) => {
  const faqs = getStore().faqs || STATIC.FAQS;
  setStore({ faqs: faqs.filter(f => f.id !== id) });
});

// ─── Contact Messages ─────────────────────────────────────────────────────────

export function useContactMessages() {
  const data = useStoreValue("contactMessages", STATIC.CONTACT_MESSAGES);
  return { data, isLoading: false, error: null };
}

export const useSendMessage = makeMutation((msgData) => {
  const messages = getStore().contactMessages || STATIC.CONTACT_MESSAGES;
  const newMsg = { ...msgData, id: Date.now(), read: false, createdAt: new Date().toISOString() };
  setStore({ contactMessages: [...messages, newMsg] });
  return newMsg;
});

export const useMarkMessageRead = makeMutation(({ id }) => {
  const messages = getStore().contactMessages || STATIC.CONTACT_MESSAGES;
  setStore({ contactMessages: messages.map(m => m.id === id ? { ...m, read: true } : m) });
});

export const useDeleteMessage = makeMutation(({ id }) => {
  const messages = getStore().contactMessages || STATIC.CONTACT_MESSAGES;
  setStore({ contactMessages: messages.filter(m => m.id !== id) });
});
