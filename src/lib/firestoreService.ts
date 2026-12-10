import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import type {
  Language,
  OrderRecord,
  OrderStatus,
  PriceAlert,
  ProduceItem,
  UserProfile,
  UserRole,
} from '../types/farmdirect';
import { OperationType, db, handleFirestoreError } from './firebase';

function clip(val: string, max: number): string {
  return val.trim().slice(0, max);
}

export async function loadOrCreateUserProfile(
  firebaseUser: User,
  preferredRole: UserRole,
  preferredLang: Language,
): Promise<UserProfile> {
  const path = `users/${firebaseUser.uid}`;
  const userRef = doc(db, 'users', firebaseUser.uid);

  try {
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      const data = snap.data();
      return {
        uid: firebaseUser.uid,
        displayName: String(data.displayName || firebaseUser.displayName || 'FarmDirect User'),
        email: String(data.email || firebaseUser.email || ''),
        role: data.role === 'farmer' ? 'farmer' : 'buyer',
        phone: typeof data.phone === 'string' ? data.phone : '',
        district: typeof data.district === 'string' ? data.district : '',
        village: typeof data.village === 'string' ? data.village : '',
        preferredLang: data.preferredLang === 'te' ? 'te' : 'en',
      };
    }

    const displayName = clip(firebaseUser.displayName || 'FarmDirect Member', 80) || 'FarmDirect Member';
    const email = clip(firebaseUser.email || 'user@farmdirect.local', 120);
    const payload = {
      uid: firebaseUser.uid,
      displayName,
      email,
      role: preferredRole,
      phone: '',
      district: '',
      village: '',
      preferredLang,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(userRef, payload);
    return {
      uid: firebaseUser.uid,
      displayName,
      email,
      role: preferredRole,
      phone: '',
      district: '',
      village: '',
      preferredLang,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveUserProfile(
  uid: string,
  updates: {
    displayName: string;
    role: UserRole;
    phone: string;
    district: string;
    village: string;
    preferredLang: Language;
  },
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: clip(updates.displayName, 80) || 'FarmDirect Member',
      role: updates.role,
      phone: clip(updates.phone, 24),
      district: clip(updates.district, 60),
      village: clip(updates.village, 60),
      preferredLang: updates.preferredLang,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchActiveProduceLots(): Promise<ProduceItem[]> {
  const path = 'produceLots';
  try {
    const q = query(collection(db, path), where('isActive', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: String(data.ownerId || ''),
        name: {
          en: String(data.nameEn || ''),
          te: String(data.nameTe || data.nameEn || ''),
        },
        variety: {
          en: String(data.varietyEn || ''),
          te: String(data.varietyTe || data.varietyEn || ''),
        },
        category: data.category,
        pricePerKg: Number(data.pricePerKg || 0),
        mandiRetailPricePerKg: Number(data.mandiRetailPricePerKg || 0),
        unitLabel: { en: 'kg', te: 'కిలో' },
        minOrderKg: Number(data.minOrderKg || 5),
        availableKg: Number(data.availableKg || 0),
        farmerName: {
          en: String(data.farmerName || ''),
          te: String(data.farmerName || ''),
        },
        farmerPhone: '',
        district: {
          en: String(data.district || ''),
          te: String(data.district || ''),
        },
        village: {
          en: String(data.village || ''),
          te: String(data.village || ''),
        },
        harvestedLabel: { en: 'Fresh Farm Lot', te: 'తాజా పొలం పంట' },
        grade: data.grade,
        description: {
          en: String(data.description || ''),
          te: String(data.description || ''),
        },
        imageUrl: String(data.imageUrl || ''),
        isUserListing: true,
      } as ProduceItem;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createProduceLot(item: ProduceItem, ownerId: string): Promise<ProduceItem> {
  const lotId = `lot_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const path = `produceLots/${lotId}`;
  try {
    const nameEn = clip(item.name.en, 80);
    const nameTe = clip(item.name.te || nameEn, 80);
    const varietyEn = clip(item.variety.en || 'Farm Fresh', 80);
    const varietyTe = clip(item.variety.te || varietyEn, 80);
    const farmerName = clip(item.farmerName.en, 80);
    const district = clip(item.district.en, 60);
    const village = clip(item.village.en, 60);
    const description = clip(item.description.en, 500);
    const imageUrl = clip(item.imageUrl, 300);

    await setDoc(doc(db, 'produceLots', lotId), {
      ownerId,
      nameEn,
      nameTe,
      varietyEn,
      varietyTe,
      category: item.category,
      grade: item.grade,
      pricePerKg: Math.max(1, Math.min(100000, Number(item.pricePerKg))),
      mandiRetailPricePerKg: Math.max(1, Math.min(150000, Number(item.mandiRetailPricePerKg))),
      minOrderKg: Math.max(1, Math.min(10000, Number(item.minOrderKg))),
      availableKg: Math.max(0, Math.min(1000000, Number(item.availableKg))),
      farmerName,
      district,
      village,
      description,
      imageUrl,
      isActive: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return { ...item, id: lotId, ownerId, isUserListing: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteProduceLot(lotId: string): Promise<void> {
  const path = `produceLots/${lotId}`;
  try {
    await deleteDoc(doc(db, 'produceLots', lotId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchUserOrders(uid: string): Promise<OrderRecord[]> {
  const path = 'orders';
  try {
    const q = query(collection(db, path), where('buyerId', '==', uid), limit(50));
    const snap = await getDocs(q);
    const loaded = snap.docs.map((d) => {
      const data = d.data();
      const createdAtTs = data.createdAt?.toDate ? data.createdAt.toDate() : null;
      return {
        id: d.id,
        buyerId: String(data.buyerId || ''),
        createdAt: createdAtTs
          ? createdAtTs.toLocaleString([], {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })
          : String(data.orderCode || 'Today'),
        buyerName: String(data.buyerName || ''),
        buyerPhone: String(data.buyerPhone || ''),
        deliveryAddress: String(data.deliveryAddress || ''),
        paymentMethod: data.paymentMethod === 'cod' ? 'cod' : 'upi',
        fulfillmentMode: data.fulfillmentMode === 'hub' ? 'hub' : 'delivery',
        items: Array.isArray(data.items) ? data.items : [],
        subtotal: Number(data.subtotal || 0),
        logisticsFee: Number(data.logisticsFee || 0),
        total: Number(data.total || 0),
        status: data.status as OrderStatus,
      } as OrderRecord;
    });
    return loaded.reverse();
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createOrderInDb(order: OrderRecord, buyerId: string): Promise<OrderRecord> {
  const orderId = `FD_2026_${Date.now()}`;
  const path = `orders/${orderId}`;
  try {
    const safeItems = order.items.slice(0, 20).map((it) => ({
      produceId: clip(it.produceId, 128),
      name: { en: clip(it.name.en, 80), te: clip(it.name.te, 80) },
      farmerName: { en: clip(it.farmerName.en, 80), te: clip(it.farmerName.te, 80) },
      pricePerKg: Number(it.pricePerKg),
      quantityKg: Number(it.quantityKg),
      lineTotal: Number(it.lineTotal),
    }));

    await setDoc(doc(db, 'orders', orderId), {
      buyerId,
      orderCode: clip(order.id, 32),
      buyerName: clip(order.buyerName, 80),
      buyerPhone: clip(order.buyerPhone, 24),
      deliveryAddress: clip(order.deliveryAddress, 200),
      paymentMethod: order.paymentMethod,
      fulfillmentMode: order.fulfillmentMode,
      items: safeItems,
      subtotal: Number(order.subtotal),
      logisticsFee: Number(order.logisticsFee),
      total: Number(order.total),
      status: 'placed',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return { ...order, id: orderId, buyerId, status: 'placed' };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function advanceOrderStatusInDb(
  orderId: string,
  nextStatus: OrderStatus,
): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      status: nextStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchUserPriceAlerts(uid: string): Promise<PriceAlert[]> {
  const path = 'priceAlerts';
  try {
    const q = query(collection(db, path), where('userId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        mandiRateId: String(data.mandiRateId || ''),
        targetPriceQuintal: Number(data.targetPriceQuintal || 0),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function upsertPriceAlertInDb(
  uid: string,
  mandiRateId: string,
  targetPriceQuintal: number,
): Promise<void> {
  const alertId = `${uid}_${mandiRateId}`;
  const path = `priceAlerts/${alertId}`;
  const ref = doc(db, 'priceAlerts', alertId);
  try {
    const existing = await getDoc(ref);
    const safeTarget = Math.max(100, Math.min(500000, Math.round(targetPriceQuintal)));
    if (existing.exists()) {
      await updateDoc(ref, {
        targetPriceQuintal: safeTarget,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        userId: uid,
        mandiRateId,
        targetPriceQuintal: safeTarget,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deletePriceAlertInDb(uid: string, mandiRateId: string): Promise<void> {
  const alertId = `${uid}_${mandiRateId}`;
  const path = `priceAlerts/${alertId}`;
  try {
    await deleteDoc(doc(db, 'priceAlerts', alertId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
