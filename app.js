(() => {
  const APP_VERSION = 'v34';
  const STORAGE_KEY = 'allowance_ledger_data_v1';
  const BANNER_DISMISSED_KEY = 'allowance_banner_closed_v1';
  let manualUpdatePending = false;

  // 极简 SF-Symbol 风格线条图标
  const ICONS = {
    food: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
    snack: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-3.2 1.5-5 1.5S9.22 5 7 5a4.91 4.91 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/></svg>',
    drink: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
    shopping: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    daily: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
    transport: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16"/><path d="M8 21l2-4"/><path d="M16 21l-2-4"/><circle cx="8" cy="14" r="1"/><circle cx="16" cy="14" r="1"/></svg>',
    fun: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4"/><path d="M8 10v4"/><circle cx="16" cy="11" r="1"/><circle cx="18" cy="13" r="1"/></svg>',
    home: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    study: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    medical: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
    refund: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>',
    extra: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>',
    repay: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l4 4-4 4"/><path d="M20 7H4"/><path d="M8 21l-4-4 4-4"/><path d="M4 17h16"/></svg>',
    parttime: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>',
    transfer_out: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>',
    transfer_in: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 7L7 17"/><path d="M17 17H7V7"/></svg>',
    transfer_internal: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h12l-3-3"/><path d="M17 17H5l3 3"/></svg>',
    fee: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 9h6M9 15h6M12 9v6"/></svg>',
    // 自定义可选极简图标
    tag: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
    heart: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    gift: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>',
    shirt: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>',
    house: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    phone: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    music: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    camera: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    sport: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M4.93 4.93l14.14 14.14"/><path d="M19.07 4.93A10 10 0 0 1 12 12a10 10 0 0 1-7.07 7.07"/></svg>',
    pet: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>',
    plane: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
  };

  const CUSTOM_ICON_KEYS = ['tag', 'heart', 'star', 'gift', 'shirt', 'house', 'phone', 'music', 'camera', 'sport', 'pet', 'plane'];
  const CUSTOM_COLORS = ['#007aff', '#34c759', '#ff9500', '#ff3b30', '#af52de', '#5856d6', '#ff2d55', '#32ade6'];

  const ACCOUNT_TYPES = {
    bank: {
      label: '银行卡',
      placeholder: '如：招商银行',
      defaultName: '',
      color: '#5856d6',
      icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20"/></svg>'
    },
    alipay: {
      label: '支付宝',
      placeholder: '如：支付宝 / 余额宝',
      defaultName: '支付宝',
      color: '#1677ff',
      icon: '支'
    },
    wechat: {
      label: '微信',
      placeholder: '如：微信零钱 / 零钱通',
      defaultName: '微信零钱',
      color: '#07c160',
      icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>'
    },
    other: {
      label: '其他',
      placeholder: '如：现金 / 定期存款',
      defaultName: '',
      color: '#8e8e93',
      icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>'
    }
  };

  const CATEGORIES = {
    expense: [
      { id: 'food', name: '餐饮', color: '#ff7a6b' },
      { id: 'daily', name: '日用', color: '#f5a623' },
      { id: 'drink', name: '饮品', color: '#52c99b' },
      { id: 'shopping', name: '购物', color: '#59aeff' },
      { id: 'snack', name: '零食', color: '#ff965a' },
      { id: 'transport', name: '交通', color: '#7879f1' },
      { id: 'fun', name: '娱乐', color: '#ec6ea8' },
      { id: 'home', name: '水电', color: '#e5b840' },
      { id: 'study', name: '学习', color: '#38bdf8' },
      { id: 'medical', name: '医疗', color: '#f87171' }
    ],
    topup: [
      { id: 'refund', name: '退款', color: '#34c759' },
      { id: 'extra', name: '补贴', color: '#007aff' },
      { id: 'repay', name: '还钱', color: '#5856d6' },
      { id: 'parttime', name: '兼职', color: '#ff9500' }
    ]
  };

  const el = (id) => document.getElementById(id);

  function createDefaultAccount(legacyTx = []) {
    return {
      id: 'acc_default_main',
      type: 'bank',
      role: 'savings',
      name: '往期生活费专卡',
      note: '存放往期结余',
      initialBalance: 0,
      tx: Array.isArray(legacyTx) ? legacyTx : []
    };
  }

  function createDefaultWechatAccount() {
    return {
      id: 'acc_default_wechat',
      type: 'wechat',
      role: 'pocket',
      name: '微信',
      note: '生活费发放入口',
      initialBalance: 0,
      tx: []
    };
  }

  function createDefaultAlipayAccount() {
    return {
      id: 'acc_default_alipay',
      type: 'alipay',
      role: 'pocket',
      name: '支付宝',
      note: '',
      initialBalance: 0,
      tx: []
    };
  }

  // 兼容旧版数据：无损迁移为「往期专卡 + 本期消费口袋（微信/支付宝/银行卡）」双层账户体系
  function normalizeStoreData(parsed) {
    const cycles = Array.isArray(parsed?.cycles) ? parsed.cycles : [];
    const customCategories = {
      expense: Array.isArray(parsed?.customCategories?.expense) ? parsed.customCategories.expense : [],
      topup: Array.isArray(parsed?.customCategories?.topup) ? parsed.customCategories.topup : []
    };
    const hiddenCategories = {
      expense: Array.isArray(parsed?.hiddenCategories?.expense) ? parsed.hiddenCategories.expense : [],
      topup: Array.isArray(parsed?.hiddenCategories?.topup) ? parsed.hiddenCategories.topup : []
    };

    let accounts = Array.isArray(parsed?.accounts) ? parsed.accounts.slice() : [];
    let primaryCardId = parsed?.primaryCardId || null;

    if (!parsed?.migratedUnifiedAccounts) {
      const legacyTx = Array.isArray(parsed?.cardTx) ? parsed.cardTx : [];
      if (!accounts.some((a) => a.id === 'acc_default_main')) {
        accounts.unshift(createDefaultAccount(legacyTx));
      } else if (legacyTx.length > 0) {
        const def = accounts.find((a) => a.id === 'acc_default_main');
        def.tx = [...(def.tx || []), ...legacyTx];
      }
      primaryCardId = primaryCardId || 'acc_default_main';
    }

    if (accounts.length === 0) {
      accounts.push(createDefaultAccount([]));
    }
    if (!accounts.some((a) => a.id === primaryCardId)) {
      primaryCardId = accounts[0].id;
    }

    // 规范 role 字段：专卡固定为 savings，其余未设 role 的账户默认为 pocket（消费口袋）
    for (const acc of accounts) {
      if (!Array.isArray(acc.tx)) acc.tx = [];
      if (acc.id === primaryCardId) {
        acc.role = 'savings';
      } else if (acc.role !== 'pocket' && acc.role !== 'savings') {
        acc.role = 'pocket';
      }
    }

    // 首次升级到「多口袋资金池」模型：补充默认的微信 & 支付宝口袋，并将进行中的旧周期无缝挂到微信口袋
    if (!parsed?.migratedPocketModel) {
      let wechatPocket = accounts.find((a) => a.role === 'pocket' && a.type === 'wechat');
      if (!wechatPocket) {
        wechatPocket = createDefaultWechatAccount();
        accounts.push(wechatPocket);
      }
      let alipayPocket = accounts.find((a) => a.role === 'pocket' && a.type === 'alipay');
      if (!alipayPocket) {
        alipayPocket = createDefaultAlipayAccount();
        accounts.push(alipayPocket);
      }

      // 将未绑定账户的进行中周期（legacy active cycle）同步到微信口袋，确保「微信余额 = 本期剩余生活费」
      for (const c of cycles) {
        if (c.status !== 'active') continue;
        const initLinkId = 'cyc_init_' + c.id;
        const alreadyHasInit = accounts.some((a) => (a.tx || []).some((t) => t.linkId === initLinkId));
        if (!alreadyHasInit) {
          c.receiveAccountId = c.receiveAccountId || wechatPocket.id;
          const recvAcc = accounts.find((a) => a.id === c.receiveAccountId) || wechatPocket;
          recvAcc.tx.push({
            id: 'atx_init_' + c.id,
            linkId: initLinkId,
            linkedCycleId: c.id,
            subtype: 'cycle_init',
            type: 'deposit',
            title: `${c.title}发放`,
            note: '',
            amount: Number(c.initialAmount || 0),
            date: c.startDate,
            time: '00:00',
            createdAt: 1
          });

          for (const r of c.records || []) {
            if (r.isTransfer) {
              // 旧版生活费↔账户联动转账：转出/转入方为微信口袋，对方已在原账户里有一条 tx
              const isOut = r.transferDirection === 'to_account' || r.type === 'expense';
              r.fromAccountId = isOut ? recvAcc.id : r.linkedAccountId;
              r.toAccountId = isOut ? r.linkedAccountId : recvAcc.id;
              const targetAcc = accounts.find((a) => a.id === r.linkedAccountId);
              if (targetAcc && targetAcc.role === 'pocket' && isOut) {
                r.type = 'transfer_internal';
                r.transferScope = 'internal';
              } else if (targetAcc && targetAcc.role === 'savings' && isOut) {
                r.type = 'transfer_to_savings';
                r.transferScope = 'to_savings';
              } else if (!isOut) {
                r.transferScope = targetAcc && targetAcc.role === 'pocket' ? 'internal' : 'from_savings';
                if (r.transferScope === 'internal') r.type = 'transfer_internal';
              }
              recvAcc.tx.push({
                id: 'atx_mig_' + r.id,
                linkId: r.linkId || ('mig_' + r.id),
                linkedCycleId: c.id,
                type: isOut ? 'withdraw' : 'deposit',
                title: isOut ? `转出至 ${targetAcc ? targetAcc.name : '账户'}` : `从 ${targetAcc ? targetAcc.name : '账户'} 转入`,
                note: r.note || '',
                amount: r.amount,
                date: r.date,
                time: r.time || '',
                createdAt: r.createdAt || Date.now()
              });
            } else {
              const linkId = r.linkId || ('rec_lnk_' + r.id);
              r.linkId = linkId;
              r.accountId = r.accountId || recvAcc.id;
              recvAcc.tx.push({
                id: 'atx_mig_' + r.id,
                linkId,
                linkedCycleId: c.id,
                type: r.type === 'expense' ? 'withdraw' : 'deposit',
                title: r.categoryName || (r.type === 'expense' ? '消费支出' : '加钱入账'),
                note: r.note || '',
                amount: r.amount,
                date: r.date,
                time: r.time || '',
                createdAt: r.createdAt || Date.now()
              });
            }
          }
        }
      }
    }

    // 保证至少有一个消费口袋
    if (!accounts.some((a) => a.role === 'pocket' && a.id !== primaryCardId)) {
      accounts.push(createDefaultWechatAccount());
    }

    let defaultReceiveAccountId = parsed?.defaultReceiveAccountId || null;
    if (!accounts.some((a) => a.id === defaultReceiveAccountId && a.role === 'pocket' && a.id !== primaryCardId)) {
      const preferWechat = accounts.find((a) => a.role === 'pocket' && a.type === 'wechat' && a.id !== primaryCardId);
      const anyPocket = accounts.find((a) => a.role === 'pocket' && a.id !== primaryCardId);
      defaultReceiveAccountId = (preferWechat || anyPocket).id;
    }

    return {
      migratedUnifiedAccounts: true,
      migratedPocketModel: true,
      cycles,
      cardTx: [],
      customCategories,
      hiddenCategories,
      accounts,
      primaryCardId,
      defaultReceiveAccountId
    };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return normalizeStoreData({});
      const normalized = normalizeStoreData(JSON.parse(raw));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      return normalized;
    } catch {
      return normalizeStoreData({});
    }
  }

  const store = loadStore();

  function isPocketAccount(acc) {
    return Boolean(acc && acc.role === 'pocket' && acc.id !== store.primaryCardId);
  }

  function getPocketAccounts() {
    return store.accounts.filter((a) => isPocketAccount(a));
  }

  function getSavingsAccounts() {
    return store.accounts.filter((a) => !isPocketAccount(a));
  }

  function getDefaultReceiveAccount() {
    const found = store.accounts.find((a) => a.id === store.defaultReceiveAccountId && isPocketAccount(a));
    if (found) return found;
    const pockets = getPocketAccounts();
    if (pockets.length > 0) {
      store.defaultReceiveAccountId = pockets[0].id;
      return pockets[0];
    }
    const wx = createDefaultWechatAccount();
    store.accounts.push(wx);
    store.defaultReceiveAccountId = wx.id;
    return wx;
  }

  const ui = {
    viewingCycleId: getInitialViewingCycleId(),
    searchQuery: '',
    ledgerSort: 'time', // 'time' | 'amount_desc' | 'amount_asc'
    // 记一笔抽屉状态
    editingRecordId: null,
    entryType: 'expense', // 'expense' | 'topup' | 'transfer'
    selectedCatId: 'food',
    selectedEntryAccountId: getDefaultReceiveAccount().id,
    transferFromAccountId: getDefaultReceiveAccount().id,
    transferToAccountId: getPocketAccounts()[1]?.id || store.primaryCardId,
    expr: '',
    // 周期弹窗
    editingCycleMode: false,
    // 期末一键归集清单状态
    settleSweepItems: [],
    // 账户存取款弹窗
    cardAdjustMode: 'deposit',
    cardAdjustTargetId: store.primaryCardId,
    // 流水折叠状态（默认折叠）
    expandedAccountIds: new Set(),
    // 明细逐笔多口袋余额折叠状态（默认折叠，支持单笔或一键全部展开）
    expandedLedgerBalIds: new Set(),
    lastLedgerSnapshot: null,
    lastFilteredRecordIds: [],
    // 自定义分类管理状态
    catManageType: 'expense',
    catManageFromSettings: false,
    customIconKey: 'tag',
    customColor: '#007aff',
    // 首页饼图分类 / 加钱明细抽屉状态（方案 A）
    catDrawerMode: 'expense', // 'expense' | 'topup' | 'saved_early' | 'settled_rollover'
    catDrawerKey: '__all__',
    catDrawerSubKey: null,
    thirdMetricAction: 'topup',
    lastSpectrumModel: null,
    // 账户添加/编辑状态
    editingAccountId: null,
    selectedAccountType: 'bank',
    selectedAccountRole: 'pocket',
    returnToTransferAfterAccountAdd: false
  };

  function getInitialViewingCycleId() {
    if (store.cycles.length === 0) return null;
    for (let i = store.cycles.length - 1; i >= 0; i--) {
      if (store.cycles[i].status === 'active') return store.cycles[i].id;
    }
    return store.cycles[store.cycles.length - 1].id;
  }

  function getPrimaryAccount() {
    const found = store.accounts.find((a) => a.id === store.primaryCardId);
    if (found) return found;
    if (store.accounts.length === 0) {
      store.accounts.push(createDefaultAccount([]));
    }
    store.primaryCardId = store.accounts[0].id;
    return store.accounts[0];
  }

  function getAccountById(id) {
    return store.accounts.find((a) => a.id === id) || null;
  }

  function makeId(prefix) {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      return true;
    } catch {
      showToast('本机存储空间不足或处于无痕模式，请先导出备份');
      return false;
    }
  }

  function formatMoney(num) {
    const val = Number(num || 0);
    return '¥' + val.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatSignedBalance(num) {
    const val = Math.round(Number(num || 0) * 100) / 100;
    return (val < 0 ? '-¥' : '¥') + Math.abs(val).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatTodayStr(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function formatTimeStr(d = new Date()) {
    const h = String(d.getHours()).padStart(2, '0');
    const min = String(d.getMinutes()).padStart(2, '0');
    return `${h}:${min}`;
  }

  function getRecordTimeStr(rec) {
    if (rec && typeof rec.time === 'string' && /^\d{2}:\d{2}$/.test(rec.time)) {
      return rec.time;
    }
    if (rec && typeof rec.createdAt === 'number' && rec.createdAt >= 1e11) {
      return formatTimeStr(new Date(rec.createdAt));
    }
    return '';
  }

  function formatChineseDate(dateStr) {
    if (!dateStr) return '';
    const parts = String(dateStr).split('-');
    if (parts.length !== 3) return dateStr;
    return `${Number(parts[0])}年${Number(parts[1])}月${Number(parts[2])}日`;
  }

  function formatRecordDateTime(rec) {
    const dateStr = formatChineseDate(rec?.date || '');
    const timeStr = getRecordTimeStr(rec);
    if (dateStr && timeStr) return `${dateStr} ${timeStr}`;
    return dateStr || timeStr;
  }

  function compareRecordsChrono(a, b) {
    const ad = a.date || '';
    const bd = b.date || '';
    if (ad !== bd) return ad < bd ? -1 : 1;
    const at = getRecordTimeStr(a);
    const bt = getRecordTimeStr(b);
    if (at !== bt) return at < bt ? -1 : 1;
    return (a.createdAt || 0) - (b.createdAt || 0);
  }

  function diffDaysInclusive(startStr, endStr) {
    if (!startStr || !endStr) return 1;
    const [y1, m1, d1] = String(startStr).split('-').map(Number);
    const [y2, m2, d2] = String(endStr).split('-').map(Number);
    if (!y1 || !m1 || !d1 || !y2 || !m2 || !d2) return 1;
    const t1 = Date.UTC(y1, m1 - 1, d1);
    const t2 = Date.UTC(y2, m2 - 1, d2);
    return Math.max(1, Math.floor((t2 - t1) / 86400000) + 1);
  }

  function shortDate(dateStr) {
    if (!dateStr) return '';
    const parts = String(dateStr).split('-');
    if (parts.length < 3) return String(dateStr);
    return `${Number(parts[1])}月${Number(parts[2])}日`;
  }

  function getCategoriesForType(type) {
    const builtIn = CATEGORIES[type] || CATEGORIES.expense;
    const hiddenSet = new Set(store.hiddenCategories?.[type] || []);
    const visibleBuiltIn = builtIn.filter((c) => !hiddenSet.has(c.id));
    const custom = store.customCategories[type] || [];
    const combined = [...visibleBuiltIn, ...custom];
    return combined.length > 0 ? combined : [builtIn[0]];
  }

  function getHiddenBuiltInCategories(type) {
    const builtIn = CATEGORIES[type] || CATEGORIES.expense;
    const hiddenSet = new Set(store.hiddenCategories?.[type] || []);
    return builtIn.filter((c) => hiddenSet.has(c.id));
  }

  function getCategoryInfo(type, catId, fallbackName = '', record = null) {
    if (catId === 'fee') {
      return { id: 'fee', name: '手续费', color: '#8e8e93', iconKey: 'fee' };
    }
    if (record?.isTransfer || type === 'transfer_internal' || type === 'transfer_to_savings' || catId === 'transfer_out' || catId === 'transfer_in' || catId === 'transfer_internal') {
      const fromAcc = record?.fromAccountId ? getAccountById(record.fromAccountId) : null;
      const toAcc = record?.toAccountId ? getAccountById(record.toAccountId) : null;
      if (fromAcc && toAcc) {
        const isSavingsOut = type === 'transfer_to_savings' || record?.transferScope === 'to_savings';
        const isSavingsIn = record?.transferScope === 'from_savings';
        return {
          id: isSavingsOut ? 'transfer_out' : (isSavingsIn ? 'transfer_in' : 'transfer_internal'),
          name: `${fromAcc.name} → ${toAcc.name}`,
          color: isSavingsOut ? '#2cc76f' : '#007aff',
          iconKey: isSavingsOut ? 'transfer_out' : (isSavingsIn ? 'transfer_in' : 'transfer_internal')
        };
      }
      const acct = record?.linkedAccountId ? getAccountById(record.linkedAccountId) : null;
      const isOut = record?.transferDirection === 'to_account' || catId === 'transfer_out';
      const dynamicName = acct
        ? (isOut ? `转出至 ${acct.name}` : `从 ${acct.name} 转入`)
        : (fallbackName || (isOut ? '转出至账户' : '从账户转入'));
      return {
        id: isOut ? 'transfer_out' : 'transfer_in',
        name: dynamicName,
        color: '#007aff',
        iconKey: isOut ? 'transfer_out' : 'transfer_in'
      };
    }

    const list = getCategoriesForType(type);
    const found = list.find((c) => c.id === catId);
    if (found) return found;
    // 若系统默认分类已被用户移除，历史账单仍保留原图标、颜色与名称
    const builtInFound = (CATEGORIES[type] || CATEGORIES.expense).find((c) => c.id === catId);
    if (builtInFound) return builtInFound;
    return {
      id: catId,
      name: fallbackName || '自定义',
      color: '#8e8e93',
      iconKey: 'tag'
    };
  }

  function getCategoryIconSvg(cat) {
    return ICONS[cat.iconKey || cat.id] || ICONS.tag;
  }

  function showToast(msg) {
    const t = el('toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.add('hidden'), 2000);
  }

  function getViewingCycle() {
    if (!ui.viewingCycleId && store.cycles.length > 0) {
      ui.viewingCycleId = getInitialViewingCycleId();
    }
    return store.cycles.find((c) => c.id === ui.viewingCycleId) || null;
  }

  // 每笔记录对「本期实际消费(已花)」的贡献（内部调拨和提前存卡不算消费，仅手续费算消费）
  function getRecordSpentAmount(r) {
    const fee = Math.max(0, Number(r?.fee || 0));
    if (r.type === 'transfer_internal' || r.type === 'transfer_to_savings') {
      return Math.round(fee * 100) / 100;
    }
    if (r.type === 'expense') {
      return Math.round(Number(r.amount || 0) * 100) / 100;
    }
    return 0;
  }

  // 每笔记录对「本期剩余生活费」的增减（内部调拨仅扣手续费；提前存卡扣本金+手续费；普通支出扣本金；加钱加本金）
  function getRecordBalanceDelta(r) {
    const amt = Number(r?.amount || 0);
    const fee = Math.max(0, Number(r?.fee || 0));
    if (r.type === 'transfer_internal') return -Math.round(fee * 100) / 100;
    if (r.type === 'transfer_to_savings') return -Math.round((amt + fee) * 100) / 100;
    if (r.type === 'expense') return -Math.round(amt * 100) / 100;
    return Math.round(amt * 100) / 100;
  }

  // 严格按日期 + 时间 + 创建顺序正序推算每笔变动后余额（保证删除退款或互转后前后连续一致）
  function computeRecordsWithRunningBalance(cycle) {
    const chronological = (cycle.records || [])
      .slice()
      .sort(compareRecordsChrono);

    let running = Math.round(Number(cycle.initialAmount || 0) * 100) / 100;
    const balanceMap = new Map();
    for (const r of chronological) {
      running = Math.round((running + getRecordBalanceDelta(r)) * 100) / 100;
      balanceMap.set(r.id, running);
    }
    return balanceMap;
  }

  // 严格按时间正序推算每笔交易发生后「各消费口袋实时余额快照」与本笔变动账户
  function computeCyclePocketSnapshots(cycle) {
    const pockets = getPocketAccounts();
    const pocketMeta = pockets.map((a) => ({
      id: a.id,
      name: a.name,
      color: (ACCOUNT_TYPES[a.type] || ACCOUNT_TYPES.other).color
    }));
    const indexById = new Map(pockets.map((a, i) => [a.id, i]));
    const snapshotMap = new Map();
    const touchedMap = new Map();

    if (!cycle || pockets.length === 0) {
      return { cycleId: cycle?.id || null, pockets: pocketMeta, snapshotMap, touchedMap };
    }

    const chronological = (cycle.records || []).slice().sort(compareRecordsChrono);
    const recvIdx = (cycle.receiveAccountId && indexById.has(cycle.receiveAccountId))
      ? indexById.get(cycle.receiveAccountId)
      : 0;

    const applyRecordDeltaToArr = (arr, r) => {
      const amt = Number(r?.amount || 0);
      const fee = Math.max(0, Number(r?.fee || 0));
      const addIdx = (idx, d) => {
        if (idx >= 0) arr[idx] = Math.round((arr[idx] + d) * 100) / 100;
      };
      const idxOf = (id, fallback) => (id && indexById.has(id) ? indexById.get(id) : fallback);
      const touched = [];
      const pushTouched = (idx) => {
        if (idx >= 0 && !touched.includes(idx)) touched.push(idx);
      };

      if (r.type === 'transfer_internal') {
        const fIdx = idxOf(r.fromAccountId, -1);
        const tIdx = idxOf(r.toAccountId, -1);
        addIdx(fIdx, -(amt + fee));
        addIdx(tIdx, amt);
        pushTouched(fIdx);
        pushTouched(tIdx);
      } else if (r.type === 'transfer_to_savings') {
        const fIdx = idxOf(r.fromAccountId, recvIdx);
        addIdx(fIdx, -(amt + fee));
        pushTouched(fIdx);
      } else if (r.isTransfer) {
        const tIdx = idxOf(r.toAccountId, recvIdx);
        addIdx(tIdx, amt);
        pushTouched(tIdx);
      } else if (r.type === 'expense') {
        const sIdx = idxOf(r.accountId, recvIdx);
        addIdx(sIdx, -amt);
        pushTouched(sIdx);
      } else {
        const dIdx = idxOf(r.accountId, recvIdx);
        addIdx(dIdx, amt);
        pushTouched(dIdx);
      }
      return touched;
    };

    const running = new Array(pockets.length).fill(0);
    running[recvIdx] = Math.round(Number(cycle.initialAmount || 0) * 100) / 100;

    // 单一进行中周期时对齐各口袋期初/历史偏置，确保最后一笔快照与 Hero 各口袋当前实际余额一致
    const activeCount = store.cycles.filter((c) => c.status === 'active').length;
    if (cycle.status === 'active' && activeCount === 1) {
      const cycleEnd = running.slice();
      for (const r of chronological) {
        applyRecordDeltaToArr(cycleEnd, r);
      }
      for (let i = 0; i < pockets.length; i++) {
        const actual = computeAccountLedger(pockets[i].initialBalance || 0, pockets[i].tx || []).balance;
        const offset = Math.round((actual - cycleEnd[i]) * 100) / 100;
        if (offset !== 0) {
          running[i] = Math.round((running[i] + offset) * 100) / 100;
        }
      }
    }

    for (const r of chronological) {
      const touched = applyRecordDeltaToArr(running, r);
      snapshotMap.set(r.id, running.slice());
      touchedMap.set(r.id, touched);
    }

    return { cycleId: cycle.id, pockets: pocketMeta, snapshotMap, touchedMap };
  }

  function computeCycleMetrics(cycle) {
    let spent = 0;
    let topup = 0;
    let savedEarly = 0;
    for (const r of cycle.records || []) {
      const s = getRecordSpentAmount(r);
      if (s > 0) spent = Math.round((spent + s) * 100) / 100;
      if (r.type === 'topup') topup = Math.round((topup + Number(r.amount || 0)) * 100) / 100;
      if (r.type === 'transfer_to_savings') savedEarly = Math.round((savedEarly + Number(r.amount || 0)) * 100) / 100;
    }
    const totalAvailable = Math.round((Number(cycle.initialAmount || 0) + topup) * 100) / 100;
    const remain = Math.round((totalAvailable - spent - savedEarly) * 100) / 100;
    const endRef = cycle.status === 'settled' && cycle.settledDate
      ? cycle.settledDate
      : formatTodayStr();
    const usedDays = diffDaysInclusive(cycle.startDate, endRef);

    return { spent, topup, savedEarly, totalAvailable, remain, usedDays };
  }

  // 账户流水同样严格按日期 + 时间 + 创建顺序正序推算每笔变动后余额
  function computeAccountLedger(initialBal, txList) {
    const chrono = (txList || [])
      .slice()
      .sort(compareRecordsChrono);
    let balance = Math.round(Number(initialBal || 0) * 100) / 100;
    const balMap = new Map();
    for (const tx of chrono) {
      if (tx.type === 'withdraw') {
        balance = Math.round((balance - tx.amount) * 100) / 100;
      } else {
        balance = Math.round((balance + tx.amount) * 100) / 100;
      }
      balMap.set(tx.id, balance);
    }
    return { balance, chrono, balMap };
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  // ==================== 联动同步与退款校准工具 ====================
  function removeLinkedAccountTx(linkId) {
    if (!linkId) return;
    for (const acc of store.accounts) {
      acc.tx = (acc.tx || []).filter((t) => t.linkId !== linkId);
    }
  }

  function removeLinkedCycleRecord(linkId) {
    if (!linkId) return null;
    for (const c of store.cycles) {
      const idx = (c.records || []).findIndex((r) => r.linkId === linkId);
      if (idx !== -1) {
        c.records.splice(idx, 1);
        return c;
      }
    }
    return null;
  }

  // 如果用户退款删除/修改的是“已结算存卡”的往期消费，自动询问是否同步修正存钱卡中对应的转存金额
  function reconcileSettledCycleRollover(cycle) {
    if (!cycle || cycle.status !== 'settled') return;

    let rolloverAcc = null;
    let rolloverTx = null;
    for (const acc of store.accounts) {
      const found = (acc.tx || []).find((t) => t.type === 'rollover' && t.cycleId === cycle.id);
      if (found) {
        rolloverAcc = acc;
        rolloverTx = found;
        break;
      }
    }

    const m = computeCycleMetrics(cycle);
    const newSave = Math.max(0, m.remain);
    const oldSave = Number(cycle.savedToCardAmount || 0);

    if (!rolloverTx || Math.abs(newSave - oldSave) < 0.005) return;

    const msg = `「${cycle.title}」已结算存卡，调整后本期结余变为 ${formatMoney(newSave)}。\n是否同步更新「${rolloverAcc.name}」中的对应转存记录（${formatMoney(oldSave)} → ${formatMoney(newSave)}），让前后金额完全一致？`;
    if (confirm(msg)) {
      cycle.savedToCardAmount = newSave;
      if (newSave > 0) {
        rolloverTx.amount = newSave;
        rolloverTx.note = `发¥${m.totalAvailable.toFixed(0)} · 花¥${m.spent.toFixed(2)} (${m.usedDays}天)`;
      } else {
        rolloverAcc.tx = rolloverAcc.tx.filter((t) => t.id !== rolloverTx.id);
      }
    }
  }

  // 汇总本期各类消费占比（纯内部调拨/存卡不混入消费占比，仅提现手续费计入「手续费」）
  function collectCycleSpendingByCategory(cycle) {
    const byCat = new Map();
    let totalSpent = 0;
    for (const r of cycle.records || []) {
      if (r.type === 'transfer_internal' || r.type === 'transfer_to_savings') {
        const fee = Math.max(0, Number(r.fee || 0));
        if (fee > 0) {
          totalSpent = Math.round((totalSpent + fee) * 100) / 100;
          const prev = byCat.get('fee') || { amount: 0, info: getCategoryInfo('expense', 'fee') };
          prev.amount = Math.round((prev.amount + fee) * 100) / 100;
          byCat.set('fee', prev);
        }
        continue;
      }
      if (r.type !== 'expense') continue;
      totalSpent = Math.round((totalSpent + r.amount) * 100) / 100;
      const key = r.isTransfer ? `tr_${r.linkedAccountId || 'acct'}` : r.categoryId;
      const prev = byCat.get(key) || {
        amount: 0,
        info: getCategoryInfo('expense', r.categoryId, r.categoryName, r)
      };
      prev.amount = Math.round((prev.amount + r.amount) * 100) / 100;
      byCat.set(key, prev);
    }

    const sorted = Array.from(byCat.entries())
      .map(([key, { amount, info }]) => ({ ...info, key, amount, pct: totalSpent > 0 ? (amount / totalSpent) * 100 : 0 }))
      .sort((a, b) => b.amount - a.amount);

    return { totalSpent, sorted };
  }

  // 汇总本期各类消费占比，生成右侧可点击环形饼图 + 紧凑分类百分比图例
  function renderCategorySpectrum(cycle) {
    const barEl = el('categorySpectrumBar');
    const legendEl = el('categorySpectrumLegend');
    const { totalSpent, sorted } = collectCycleSpendingByCategory(cycle);

    if (totalSpent <= 0 || sorted.length === 0) {
      ui.lastSpectrumModel = null;
      barEl.innerHTML = `<svg class="hero-pie-svg" width="66" height="66" viewBox="0 0 100 100" aria-label="暂无消费占比">
        <circle cx="50" cy="50" r="39" fill="none" stroke="var(--separator)" stroke-width="14" />
        <text x="50" y="47" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">支出占比</text>
        <text x="50" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-tertiary)">暂无</text>
      </svg>`;
      legendEl.innerHTML = '<span class="spectrum-empty-hint">记一笔后这里按颜色展示环形占比</span>';
      return;
    }

    // 最多显示前 4 个核心分类，超出部分汇总为「其他」，保持 Apple Card 视觉极简
    let slices = sorted.map((s) => ({ ...s, specKey: s.key }));
    let otherSubcats = [];
    if (sorted.length > 4) {
      const top4 = sorted.slice(0, 4).map((s) => ({ ...s, specKey: s.key }));
      otherSubcats = sorted.slice(4);
      const restAmt = Math.round(otherSubcats.reduce((s, x) => s + x.amount, 0) * 100) / 100;
      slices = [...top4, { id: '__other__', key: '__other__', specKey: '__other__', name: '其他', color: '#b8bcc6', amount: restAmt }];
    }

    // 计算精确到整数或 1 位小数的百分比，确保各段直观清晰
    const items = slices.map((s) => {
      const rawPct = (s.amount / totalSpent) * 100;
      const pctText = rawPct >= 10 ? `${Math.round(rawPct)}%` : `${rawPct.toFixed(1)}%`;
      return { ...s, rawPct, pctText };
    });

    ui.lastSpectrumModel = {
      cycleId: cycle.id,
      cycleTitle: cycle.title,
      totalSpent,
      sorted,
      slices: items,
      otherSubcats
    };

    const r = 39;
    const circ = 2 * Math.PI * r;
    const gap = items.length > 1 ? 2.2 : 0;
    let offset = 0;
    const arcsHtml = items.map((item) => {
      const arcLen = Math.max(4, (item.rawPct / 100) * circ - gap);
      const seg = `<circle class="hero-pie-slice" cx="50" cy="50" r="${r}" fill="none" stroke="${item.color}" stroke-width="14" stroke-dasharray="${arcLen.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" data-spec-key="${escapeHtml(item.specKey)}" aria-label="${escapeHtml(item.name)} ${item.pctText}" />`;
      offset += (item.rawPct / 100) * circ;
      return seg;
    }).join('');

    barEl.innerHTML = `<svg class="hero-pie-svg" width="66" height="66" viewBox="0 0 100 100" aria-label="消费占比饼图">
      <g transform="rotate(-90 50 50)">
        <circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--separator)" stroke-width="14" />
        ${arcsHtml}
      </g>
      <g class="hero-pie-center" data-spec-key="__all__">
        <circle cx="50" cy="50" r="28" fill="transparent" />
        <text x="50" y="46" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">支出占比</text>
        <text x="50" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)">点看明细</text>
      </g>
    </svg>`;

    legendEl.innerHTML = items.map((item) => `
      <button type="button" class="spectrum-item" data-spec-key="${escapeHtml(item.specKey)}">
        <span class="spectrum-item-name">
          <span class="spectrum-dot" style="background:${item.color}"></span>
          <span class="spectrum-item-text">${escapeHtml(item.name)}</span>
        </span>
        <span class="spectrum-pct tabular">${item.pctText}</span>
      </button>
    `).join('');
  }

  function getCycleExpensesForKeys(cycle, targetKeysSet) {
    const out = [];
    const list = (cycle?.records || []).slice().sort((a, b) => compareRecordsChrono(b, a));
    for (const r of list) {
      if (r.type === 'transfer_internal' || r.type === 'transfer_to_savings') {
        const fee = Math.max(0, Number(r.fee || 0));
        if (fee > 0 && targetKeysSet.has('fee')) {
          out.push({ rec: r, catInfo: getCategoryInfo('expense', 'fee'), amt: fee, isFee: true });
        }
        continue;
      }
      if (r.type !== 'expense') continue;
      const key = r.isTransfer ? `tr_${r.linkedAccountId || 'acct'}` : r.categoryId;
      if (targetKeysSet.has(key)) {
        out.push({ rec: r, catInfo: getCategoryInfo('expense', r.categoryId, r.categoryName, r), amt: Number(r.amount || 0), isFee: false });
      }
    }
    return out;
  }

  function collectCycleTopupsByCategory(cycle) {
    const byCat = new Map();
    let totalTopup = 0;
    const list = (cycle?.records || []).slice().sort((a, b) => compareRecordsChrono(b, a));
    const bills = [];
    for (const r of list) {
      if (r.type !== 'topup') continue;
      const amt = Math.round(Number(r.amount || 0) * 100) / 100;
      totalTopup = Math.round((totalTopup + amt) * 100) / 100;
      const key = r.isTransfer ? `tr_in_${r.fromAccountId || r.linkedAccountId || 'acct'}` : (r.categoryId || 'extra');
      const catInfo = getCategoryInfo('topup', r.categoryId, r.categoryName, r);
      const prev = byCat.get(key) || { amount: 0, count: 0, info: catInfo };
      prev.amount = Math.round((prev.amount + amt) * 100) / 100;
      prev.count += 1;
      byCat.set(key, prev);
      bills.push({ rec: r, catInfo, amt, key });
    }
    const sorted = Array.from(byCat.entries())
      .map(([key, { amount, count, info }]) => ({
        ...info,
        key,
        amount,
        count,
        pct: totalTopup > 0 ? (amount / totalTopup) * 100 : 0
      }))
      .sort((a, b) => b.amount - a.amount);
    return { totalTopup, sorted, bills };
  }

  function openCategoryDrawer(specKey = '__all__', mode = 'expense') {
    const cycle = getViewingCycle();
    if (!cycle) return;
    ui.catDrawerMode = mode || 'expense';
    if (ui.catDrawerMode === 'expense' && (!ui.lastSpectrumModel || ui.lastSpectrumModel.cycleId !== cycle.id)) {
      showToast('本期暂无支出明细');
      return;
    }
    ui.catDrawerKey = specKey || '__all__';
    ui.catDrawerSubKey = null;
    renderCategoryDrawer();
    el('catDrawerModal').classList.remove('hidden');
  }

  function closeCategoryDrawer() {
    el('catDrawerModal').classList.add('hidden');
  }

  function renderCategoryDrawer() {
    const cycle = getViewingCycle();
    if (!cycle) {
      closeCategoryDrawer();
      return;
    }

    const tabsEl = el('catDrawerTabs');
    const bodyEl = el('catDrawerBody');

    // 加钱明细模式
    if (ui.catDrawerMode === 'topup') {
      const { totalTopup, sorted, bills } = collectCycleTopupsByCategory(cycle);
      el('catDrawerTitle').textContent = '加钱明细';
      el('catDrawerSub').textContent = `${cycle.title} · 共加钱 ${totalTopup > 0 ? '+' + formatMoney(totalTopup) : '¥0.00'}`;

      if (bills.length === 0) {
        tabsEl.innerHTML = '';
        bodyEl.innerHTML = `<div class="cat-drawer-summary">
          <div class="cat-drawer-summary-left">
            <div class="cat-badge" style="background:var(--green-soft);color:var(--green)">${ICONS.extra}</div>
            <div>
              <div class="cat-drawer-summary-name">本期暂无加钱记录</div>
              <div class="cat-drawer-summary-sub">退款、兼职、补贴或从专卡转入都会汇总在这里</div>
            </div>
          </div>
          <div class="cat-drawer-summary-amt tabular">¥0.00</div>
        </div>`;
        return;
      }

      if (ui.catDrawerKey !== '__all__' && !sorted.some((s) => s.key === ui.catDrawerKey)) {
        ui.catDrawerKey = '__all__';
      }

      tabsEl.innerHTML = `<button type="button" class="cat-drawer-tab ${ui.catDrawerKey === '__all__' ? 'active' : ''}" data-drawer-tab="__all__">全部 (${bills.length})</button>` +
        sorted.map((s) => `
          <button type="button" class="cat-drawer-tab ${ui.catDrawerKey === s.key ? 'active' : ''}" data-drawer-tab="${escapeHtml(s.key)}">
            <span class="spectrum-dot" style="background:${s.color}"></span>
            <span>${escapeHtml(s.name)}</span>
          </button>
        `).join('');

      const activeGroup = ui.catDrawerKey === '__all__' ? null : sorted.find((s) => s.key === ui.catDrawerKey);
      const filteredBills = activeGroup ? bills.filter((b) => b.key === activeGroup.key) : bills;
      const sumAmt = activeGroup ? activeGroup.amount : totalTopup;
      const pctText = activeGroup ? `${(activeGroup.pct >= 10 ? Math.round(activeGroup.pct) : activeGroup.pct.toFixed(1))}%` : '100%';
      const summaryIcon = activeGroup ? getCategoryIconSvg(activeGroup) : ICONS.extra;
      const summaryColor = activeGroup ? activeGroup.color : '#2cc76f';

      const sourceChipsHtml = (ui.catDrawerKey === '__all__' && sorted.length > 1) ? `
        <div class="cat-drawer-subcats">
          <div class="cat-drawer-subcats-head">
            <span>按加钱来源筛选（共 ${sorted.length} 类）</span>
          </div>
          <div class="cat-drawer-subcat-list">
            ${sorted.map((s) => `
              <button type="button" class="cat-subcat-chip" data-drawer-tab="${escapeHtml(s.key)}">
                <span class="spectrum-dot" style="background:${s.color}"></span>
                <span>${escapeHtml(s.name)} (${s.count})</span>
                <strong class="tabular">+${formatMoney(s.amount)}</strong>
              </button>
            `).join('')}
          </div>
        </div>` : '';

      const billsHtml = `<div class="cat-drawer-list">
        ${filteredBills.map(({ rec, catInfo, amt }) => {
          const toAcc = rec.toAccountId
            ? getAccountById(rec.toAccountId)
            : (rec.accountId ? getAccountById(rec.accountId) : null);
          const metaParts = [formatRecordDateTime(rec)];
          if (rec.note) metaParts.push(rec.note);
          return `<button type="button" class="cat-drawer-bill" data-drawer-bill="${rec.id}">
            <div class="item-mid">
              <div class="item-title">
                <span class="item-title-name">${escapeHtml(catInfo.name)}${toAcc ? `<span class="acct-tag">入 ${escapeHtml(toAcc.name)}</span>` : ''}</span>
              </div>
              <div class="item-sub">${escapeHtml(metaParts.filter(Boolean).join(' · '))}</div>
            </div>
            <div class="item-right">
              <div class="item-amount topup tabular">+${formatMoney(amt)}</div>
            </div>
          </button>`;
        }).join('')}
      </div>`;

      bodyEl.innerHTML = `
        <div class="cat-drawer-summary">
          <div class="cat-drawer-summary-left">
            <div class="cat-badge" style="background:${summaryColor}1a;color:${summaryColor}">${summaryIcon}</div>
            <div>
              <div class="cat-drawer-summary-name">${escapeHtml(activeGroup ? activeGroup.name : '本期加钱合计')}</div>
              <div class="cat-drawer-summary-sub">共 ${filteredBills.length} 笔入账${activeGroup ? ` · 占加钱 ${pctText}` : ' · 点击下方记录可修改'}</div>
            </div>
          </div>
          <div class="cat-drawer-summary-amt tabular" style="color:var(--green)">+${formatMoney(sumAmt)}</div>
        </div>
        ${sourceChipsHtml}
        ${billsHtml}
      `;
      return;
    }

    // 提前转存 / 已结算归集明细模式
    if (ui.catDrawerMode === 'saved_early' || ui.catDrawerMode === 'settled_rollover') {
      const earlyRecords = (cycle.records || [])
        .filter((r) => r.type === 'transfer_to_savings')
        .sort((a, b) => compareRecordsChrono(b, a));
      const { totalTopup, bills: topupBills } = collectCycleTopupsByCategory(cycle);
      const isSettled = ui.catDrawerMode === 'settled_rollover';
      const savedTotal = isSettled
        ? Number(cycle.savedToCardAmount || 0)
        : Math.round(earlyRecords.reduce((s, r) => s + Number(r.amount || 0), 0) * 100) / 100;

      el('catDrawerTitle').textContent = isSettled ? '本期存卡与资金明细' : '提前存卡明细';
      el('catDrawerSub').textContent = `${cycle.title} · ${isSettled ? '结余存卡' : '已转存'} ${formatMoney(savedTotal)}`;
      tabsEl.innerHTML = '';

      const targetAcc = cycle.savedToAccountId ? getAccountById(cycle.savedToAccountId) : null;
      const targetName = targetAcc ? targetAcc.name : (cycle.savedToAccountName || '存钱卡');
      const earlyListHtml = earlyRecords.length > 0 ? `
        <div class="cat-drawer-list">
          ${earlyRecords.map((rec) => {
            const catInfo = getCategoryInfo(rec.type, rec.categoryId, rec.categoryName, rec);
            const metaParts = [formatRecordDateTime(rec)];
            if (rec.fee > 0) metaParts.push(`手续费 ¥${Number(rec.fee).toFixed(2)}`);
            if (rec.note) metaParts.push(rec.note);
            return `<button type="button" class="cat-drawer-bill" data-drawer-bill="${rec.id}">
              <div class="item-mid">
                <div class="item-title">
                  <span class="item-title-name">${escapeHtml(catInfo.name)}</span>
                </div>
                <div class="item-sub">${escapeHtml(metaParts.filter(Boolean).join(' · '))}</div>
              </div>
              <div class="item-right">
                <div class="item-amount transfer_savings tabular">-${formatMoney(rec.amount)}</div>
              </div>
            </button>`;
          }).join('')}
        </div>` : '';

      const topupSectionHtml = (isSettled && topupBills.length > 0) ? `
        <div class="cat-drawer-subcats">
          <div class="cat-drawer-subcats-head">
            <span>本期加钱记录（共 ${topupBills.length} 笔 · +${formatMoney(totalTopup)}）</span>
          </div>
          <div class="cat-drawer-list">
            ${topupBills.map(({ rec, catInfo, amt }) => `
              <button type="button" class="cat-drawer-bill" data-drawer-bill="${rec.id}">
                <div class="item-mid">
                  <div class="item-title"><span class="item-title-name">${escapeHtml(catInfo.name)}</span></div>
                  <div class="item-sub">${escapeHtml([formatRecordDateTime(rec), rec.note].filter(Boolean).join(' · '))}</div>
                </div>
                <div class="item-right">
                  <div class="item-amount topup tabular">+${formatMoney(amt)}</div>
                </div>
              </button>
            `).join('')}
          </div>
        </div>` : '';

      bodyEl.innerHTML = `
        <div class="cat-drawer-summary">
          <div class="cat-drawer-summary-left">
            <div class="cat-badge" style="background:var(--green-soft);color:var(--green)">${ICONS.transfer_out}</div>
            <div>
              <div class="cat-drawer-summary-name">${isSettled ? `已归集至「${escapeHtml(targetName)}」` : '提前存卡合计'}</div>
              <div class="cat-drawer-summary-sub">${isSettled ? (cycle.settledDate ? `${shortDate(cycle.settledDate)} 结算` : '已结算归集') : `共 ${earlyRecords.length} 笔提前转存`}</div>
            </div>
          </div>
          <div class="cat-drawer-summary-amt tabular" style="color:var(--green)">${formatMoney(savedTotal)}</div>
        </div>
        ${earlyListHtml}
        ${topupSectionHtml}
      `;
      return;
    }

    const model = ui.lastSpectrumModel;
    if (!model) {
      closeCategoryDrawer();
      return;
    }

    el('catDrawerTitle').textContent = '分类消费明细';
    el('catDrawerSub').textContent = `${cycle.title} · 共花 ${formatMoney(model.totalSpent)}`;

    tabsEl.innerHTML = `<button type="button" class="cat-drawer-tab ${ui.catDrawerKey === '__all__' ? 'active' : ''}" data-drawer-tab="__all__">全部排行</button>` +
      model.slices.map((s) => `
        <button type="button" class="cat-drawer-tab ${ui.catDrawerKey === s.specKey ? 'active' : ''}" data-drawer-tab="${escapeHtml(s.specKey)}">
          <span class="spectrum-dot" style="background:${s.color}"></span>
          <span>${escapeHtml(s.name)}</span>
        </button>
      `).join('');

    if (ui.catDrawerKey === '__all__') {
      const topKeys = new Set(model.slices.filter((s) => s.specKey !== '__other__').map((s) => s.specKey));
      bodyEl.innerHTML = `<div class="cat-drawer-rank-card">
        <div class="picker-mini-label">点击任意分类直达对应账单明细</div>
        ${model.sorted.map((item) => {
          const pctStr = item.pct >= 10 ? `${Math.round(item.pct)}%` : `${item.pct.toFixed(1)}%`;
          const jumpKey = topKeys.has(item.key) ? item.key : '__other__';
          const jumpSub = topKeys.has(item.key) ? '' : item.key;
          return `<button type="button" class="cat-drawer-rank-row" data-drawer-tab="${escapeHtml(jumpKey)}" data-drawer-sub="${escapeHtml(jumpSub)}">
            <div class="cat-drawer-rank-top">
              <span class="inline-flex items-center gap-1.5 font-medium"><span class="spectrum-dot" style="background:${item.color}"></span>${escapeHtml(item.name)}</span>
              <span class="tabular"><strong>${formatMoney(item.amount)}</strong> <span class="meta-text">${pctStr}</span></span>
            </div>
            <div class="cat-drawer-rank-track">
              <div class="cat-drawer-rank-fill" style="width:${Math.max(2, item.pct).toFixed(1)}%;background:${item.color}"></div>
            </div>
          </button>`;
        }).join('')}
      </div>`;
      return;
    }

    const activeSlice = model.slices.find((s) => s.specKey === ui.catDrawerKey) || model.slices[0];
    if (!activeSlice) return;

    const isOther = activeSlice.specKey === '__other__';
    let targetKeys = new Set();
    if (isOther) {
      if (ui.catDrawerSubKey) {
        targetKeys.add(ui.catDrawerSubKey);
      } else {
        for (const sc of model.otherSubcats) targetKeys.add(sc.key);
      }
    } else {
      targetKeys.add(activeSlice.specKey);
    }

    const bills = getCycleExpensesForKeys(cycle, targetKeys);
    const activeSum = Math.round(bills.reduce((s, b) => s + b.amt, 0) * 100) / 100;
    const activePct = model.totalSpent > 0 ? (activeSum / model.totalSpent) * 100 : 0;
    const pctLabel = activePct >= 10 ? `${Math.round(activePct)}%` : `${activePct.toFixed(1)}%`;
    const subItem = isOther && ui.catDrawerSubKey
      ? model.otherSubcats.find((sc) => sc.key === ui.catDrawerSubKey)
      : null;

    const summaryColor = subItem ? subItem.color : activeSlice.color;
    const summaryName = subItem ? `${activeSlice.name} · ${subItem.name}` : activeSlice.name;
    const summaryIcon = subItem
      ? getCategoryIconSvg(subItem)
      : (isOther ? ICONS.tag : getCategoryIconSvg(activeSlice));

    const subcatsHtml = (isOther && model.otherSubcats.length > 0) ? `
      <div class="cat-drawer-subcats">
        <div class="cat-drawer-subcats-head">
          <span>「其他」共包含 ${model.otherSubcats.length} 个分类（点击筛选）</span>
          ${ui.catDrawerSubKey ? '<button type="button" class="text-link-btn" data-drawer-sub="">看全部</button>' : ''}
        </div>
        <div class="cat-drawer-subcat-list">
          ${model.otherSubcats.map((sc) => `
            <button type="button" class="cat-subcat-chip ${ui.catDrawerSubKey === sc.key ? 'active' : ''}" data-drawer-sub="${escapeHtml(sc.key)}">
              <span class="spectrum-dot" style="background:${sc.color}"></span>
              <span>${escapeHtml(sc.name)}</span>
              <strong class="tabular">${formatMoney(sc.amount)}</strong>
            </button>
          `).join('')}
        </div>
      </div>` : '';

    const billsHtml = bills.length > 0 ? `
      <div class="cat-drawer-list">
        ${bills.map(({ rec, catInfo, amt, isFee }) => {
          const acct = isFee
            ? (rec.fromAccountId ? getAccountById(rec.fromAccountId) : null)
            : (rec.accountId ? getAccountById(rec.accountId) : null);
          const metaParts = [formatRecordDateTime(rec)];
          if (isFee && rec.toAccountId) {
            const toAcc = getAccountById(rec.toAccountId);
            if (toAcc) metaParts.push(`调拨至${toAcc.name}`);
          }
          if (rec.note) metaParts.push(rec.note);
          return `<button type="button" class="cat-drawer-bill" data-drawer-bill="${rec.id}">
            <div class="item-mid">
              <div class="item-title">
                <span class="item-title-name">${escapeHtml(catInfo.name)}${acct ? `<span class="acct-tag">${escapeHtml(acct.name)}</span>` : ''}</span>
              </div>
              <div class="item-sub">${escapeHtml(metaParts.filter(Boolean).join(' · '))}</div>
            </div>
            <div class="item-right">
              <div class="item-amount expense tabular">-${formatMoney(amt)}</div>
            </div>
          </button>`;
        }).join('')}
      </div>` : '<div class="collapse-empty">暂无明细记录</div>';

    bodyEl.innerHTML = `
      <div class="cat-drawer-summary">
        <div class="cat-drawer-summary-left">
          <div class="cat-badge" style="background:${summaryColor}1a;color:${summaryColor}">${summaryIcon}</div>
          <div>
            <div class="cat-drawer-summary-name">${escapeHtml(summaryName)}</div>
            <div class="cat-drawer-summary-sub">共 ${bills.length} 笔 · 占本期已花 ${pctLabel}</div>
          </div>
        </div>
        <div class="cat-drawer-summary-amt tabular">${formatMoney(activeSum)}</div>
      </div>
      ${subcatsHtml}
      ${billsHtml}
    `;
  }

  // ==================== 顶部周期卡片渲染 ====================
  function renderHero() {
    const cycle = getViewingCycle();
    const switcher = el('cycleSwitcher');

    if (!cycle) {
      switcher.classList.add('hidden');
      el('noCycleHero').classList.remove('hidden');
      el('activeCycleHero').classList.add('hidden');
      return;
    }

    el('noCycleHero').classList.add('hidden');
    el('activeCycleHero').classList.remove('hidden');
    switcher.classList.remove('hidden');

    const idx = store.cycles.findIndex((c) => c.id === cycle.id);
    el('currentCycleLabel').textContent = cycle.title;
    el('prevCycleBtn').disabled = idx <= 0;
    el('nextCycleBtn').disabled = idx >= store.cycles.length - 1;

    const m = computeCycleMetrics(cycle);
    const remainEl = el('cycleRemainAmount');
    remainEl.textContent = formatSignedBalance(m.remain);
    remainEl.classList.toggle('negative', m.remain < 0);

    const statusPill = el('cycleStatusPill');
    const pocketStripEl = el('pocketBalancesStrip');
    const thirdValEl = el('thirdMetricValue');
    if (cycle.status === 'active') {
      el('cycleDateRange').textContent = `${shortDate(cycle.startDate)}起`;
      statusPill.textContent = `第${m.usedDays}天`;
      statusPill.classList.add('active');
      el('remainTitleLabel').textContent = '剩余生活费';
      if (m.savedEarly > 0 && m.topup === 0) {
        el('thirdMetricLabel').textContent = '已转存';
        thirdValEl.textContent = formatMoney(m.savedEarly);
        thirdValEl.classList.remove('plus');
        ui.thirdMetricAction = 'saved_early';
      } else {
        el('thirdMetricLabel').textContent = '加钱';
        thirdValEl.textContent = m.topup > 0 ? `+${formatMoney(m.topup)}` : '¥0';
        thirdValEl.classList.toggle('plus', m.topup > 0);
        ui.thirdMetricAction = 'topup';
      }

      // 渲染各消费口袋实时分布胶囊（点击即可快捷调拨）
      const pockets = getPocketAccounts();
      if (pockets.length > 0) {
        const chipsHtml = pockets.map((acc) => {
          const meta = ACCOUNT_TYPES[acc.type] || ACCOUNT_TYPES.other;
          const bal = computeAccountLedger(acc.initialBalance || 0, acc.tx || []).balance;
          return `<button type="button" class="pocket-chip" data-quick-pocket="${acc.id}">
            <span class="pocket-chip-dot" style="background:${meta.color}"></span>
            <span>${escapeHtml(acc.name)}</span>
            <span class="pocket-chip-amt tabular ${bal < 0 ? 'negative' : ''}">${formatSignedBalance(bal)}</span>
          </button>`;
        }).join('');
        pocketStripEl.innerHTML = chipsHtml + `<button type="button" class="pocket-chip transfer-action" data-quick-transfer="1">⇄ 调拨</button>`;
        pocketStripEl.classList.remove('hidden');
      } else {
        pocketStripEl.classList.add('hidden');
      }

      el('activeCycleActions').classList.remove('hidden');
      el('settledCycleBanner').classList.add('hidden');
    } else {
      el('cycleDateRange').textContent = `${shortDate(cycle.startDate)}-${shortDate(cycle.settledDate)} · ${m.usedDays}天`;
      statusPill.textContent = '已结算';
      statusPill.classList.remove('active');
      el('remainTitleLabel').textContent = '本期结余';
      el('thirdMetricLabel').textContent = '存卡';
      thirdValEl.textContent = formatMoney(cycle.savedToCardAmount || 0);
      thirdValEl.classList.remove('plus');
      ui.thirdMetricAction = 'settled_rollover';

      pocketStripEl.classList.add('hidden');
      el('activeCycleActions').classList.add('hidden');
      el('settledCycleBanner').classList.remove('hidden');
      const targetAcc = cycle.savedToAccountId ? getAccountById(cycle.savedToAccountId) : null;
      const targetName = targetAcc ? targetAcc.name : (cycle.savedToAccountName || '存钱卡');
      el('settledSummaryText').textContent = `已归集至「${targetName}」${formatMoney(cycle.savedToCardAmount || 0)}`;

      const targetLatestId = getInitialViewingCycleId();
      el('backToLatestBtn').classList.toggle('hidden', targetLatestId === cycle.id);
    }

    const recvAcc = cycle.receiveAccountId ? getAccountById(cycle.receiveAccountId) : null;
    el('cycleInitialLabel').textContent = recvAcc ? `发放·${recvAcc.name}` : '发放';
    el('cycleInitialAmount').textContent = formatMoney(cycle.initialAmount);
    el('cycleSpentAmount').textContent = formatMoney(m.spent);

    renderCategorySpectrum(cycle);
  }

  const LEDGER_CHEVRON_SVG = '<svg class="ledger-bal-chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';

  function buildLedgerExpandedPocketsHtml(recId, snap) {
    const vals = snap?.snapshotMap?.get(recId);
    if (!vals || !snap?.pockets?.length) return '';
    const touched = snap.touchedMap.get(recId) || [];
    const pillsHtml = snap.pockets.map((p, idx) => {
      const val = vals[idx] || 0;
      const isTouched = touched.includes(idx);
      return `<span class="ledger-pocket-pill ${isTouched ? 'touched' : ''}">
        <span class="ledger-bal-dot" style="background:${p.color}"></span>
        <span>${escapeHtml(p.name)}</span>
        <span class="tabular ${val < 0 ? 'negative' : ''}">${formatSignedBalance(val)}</span>
      </span>`;
    }).join('');
    return `<div class="ledger-all-pockets">${pillsHtml}</div>`;
  }

  function buildLedgerBalTriggerHtml(recId, balAfter, snap, isExpanded) {
    const vals = snap?.snapshotMap?.get(recId);
    const touched = snap?.touchedMap?.get(recId) || [];
    const totalCls = balAfter < 0 ? 'negative' : '';
    const totalSpan = `<span class="ledger-bal-total tabular ${totalCls}">总余 ${formatSignedBalance(balAfter)}</span>`;

    if (!vals || !snap?.pockets?.length) {
      return `<div class="ledger-bal-trigger"><span class="ledger-bal-left">${totalSpan}</span></div>`;
    }

    let leftHtml = '';
    if (touched.length >= 2) {
      const parts = touched.map((idx) => {
        const p = snap.pockets[idx];
        const v = vals[idx] || 0;
        return `<span class="ledger-bal-acct ${v < 0 ? 'negative' : ''}"><span class="ledger-bal-dot" style="background:${p.color}"></span><span>${escapeHtml(p.name)} <span class="tabular">${formatSignedBalance(v)}</span></span></span>`;
      }).join('<span class="ledger-bal-sep">·</span>');
      leftHtml = `${parts}<span class="ledger-bal-sep">·</span>${totalSpan}`;
    } else if (touched.length === 1) {
      const idx = touched[0];
      const p = snap.pockets[idx];
      const v = vals[idx] || 0;
      leftHtml = `<span class="ledger-bal-acct ${v < 0 ? 'negative' : ''}"><span class="ledger-bal-dot" style="background:${p.color}"></span><span>${escapeHtml(p.name)}余 <span class="tabular">${formatSignedBalance(v)}</span></span></span><span class="ledger-bal-sep">·</span>${totalSpan}`;
    } else {
      leftHtml = totalSpan;
    }

    return `<button type="button" class="ledger-bal-trigger ${isExpanded ? 'expanded' : ''}" data-toggle-bal="${recId}" aria-expanded="${isExpanded}">
      <span class="ledger-bal-left">${leftHtml}</span>
      ${LEDGER_CHEVRON_SVG}
    </button>`;
  }

  function syncLedgerExpandAllBtn() {
    const btn = el('toggleAllBalBtn');
    const label = el('toggleAllBalLabel');
    if (!btn || !label) return;
    const ids = ui.lastFilteredRecordIds || [];
    const hasRows = ids.length > 0;
    const allExpanded = hasRows && ids.every((id) => ui.expandedLedgerBalIds.has(id));
    btn.disabled = !hasRows;
    btn.classList.toggle('active', allExpanded);
    btn.setAttribute('aria-pressed', String(allExpanded));
    label.textContent = allExpanded ? '收起余额' : '展开余额';
  }

  // ==================== Tab 1: 明细（带联动标识与变动后余额） ====================
  function renderLedger() {
    const cycle = getViewingCycle();
    const listEl = el('ledgerList');
    const emptyEl = el('emptyLedgerState');

    if (!cycle) {
      ui.lastFilteredRecordIds = [];
      ui.lastLedgerSnapshot = null;
      syncLedgerExpandAllBtn();
      listEl.innerHTML = '';
      emptyEl.classList.remove('hidden');
      el('emptyLedgerTitle').textContent = '尚未开启生活费周期';
      el('emptyLedgerDesc').textContent = '点上方「发放新一期生活费」开始，或先生成示例数据预览';
      el('loadDemoBtn').classList.remove('hidden');
      return;
    }

    const balanceMap = computeRecordsWithRunningBalance(cycle);
    const pocketSnap = computeCyclePocketSnapshots(cycle);
    ui.lastLedgerSnapshot = pocketSnap;
    const q = ui.searchQuery.trim().toLowerCase();

    const sortBtn = el('ledgerSortBtn');
    const sortLabel = el('ledgerSortLabel');
    if (ui.ledgerSort === 'amount_desc') {
      sortLabel.textContent = '金额 ↓';
      sortBtn.classList.add('active');
    } else if (ui.ledgerSort === 'amount_asc') {
      sortLabel.textContent = '金额 ↑';
      sortBtn.classList.add('active');
    } else {
      sortLabel.textContent = '按时间';
      sortBtn.classList.remove('active');
    }

    const filtered = (cycle.records || []).filter((r) => {
      if (!q) return true;
      const cat = getCategoryInfo(r.type, r.categoryId, r.categoryName, r);
      const acct = r.accountId ? getAccountById(r.accountId) : null;
      return (
        cat.name.toLowerCase().includes(q) ||
        (acct && acct.name.toLowerCase().includes(q)) ||
        (r.note && r.note.toLowerCase().includes(q)) ||
        (r.date && r.date.toLowerCase().includes(q)) ||
        formatRecordDateTime(r).toLowerCase().includes(q) ||
        String(r.amount).includes(q)
      );
    });

    if (filtered.length === 0) {
      ui.lastFilteredRecordIds = [];
      syncLedgerExpandAllBtn();
      listEl.innerHTML = '';
      emptyEl.classList.remove('hidden');
      el('emptyLedgerTitle').textContent = '暂无账单记录';
      el('emptyLedgerDesc').textContent = '点击底部「＋」记一笔或与支付宝/微信/银行卡互转';
      const hasAnyTx = store.accounts.some((a) => (a.tx || []).length > 0);
      el('loadDemoBtn').classList.toggle('hidden', store.cycles.length > 0 && hasAnyTx);
      return;
    }

    ui.lastFilteredRecordIds = filtered.map((r) => r.id);
    emptyEl.classList.add('hidden');

    const renderRowHtml = (item) => {
      const cat = getCategoryInfo(item.type, item.categoryId, item.categoryName, item);
      const isInternal = item.type === 'transfer_internal';
      const isToSavings = item.type === 'transfer_to_savings';
      const fee = Math.max(0, Number(item.fee || 0));
      const safeNote = escapeHtml(item.note || '');
      const balAfter = balanceMap.get(item.id);
      const iconSvg = getCategoryIconSvg(cat);
      const isBalExpanded = ui.expandedLedgerBalIds.has(item.id);

      let badgeHtml = '';
      if (isInternal) {
        badgeHtml = '<span class="link-tag internal">内部调拨</span>';
      } else if (isToSavings) {
        badgeHtml = '<span class="link-tag savings">提前存卡</span>';
      } else if (item.isTransfer) {
        badgeHtml = '<span class="link-tag">从专卡转入</span>';
      } else if (item.accountId) {
        const acct = getAccountById(item.accountId);
        if (acct) badgeHtml = `<span class="acct-tag">${escapeHtml(acct.name)}</span>`;
      }

      let amountText = '';
      let amountCls = item.type;
      if (isInternal) {
        amountText = `¥${item.amount.toFixed(2)}`;
        amountCls = 'transfer_internal';
      } else if (isToSavings) {
        amountText = `-¥${item.amount.toFixed(2)}`;
        amountCls = 'transfer_savings';
      } else {
        const sign = item.type === 'expense' ? '-' : '+';
        amountText = `${sign}${item.amount.toFixed(2)}`;
      }

      const dateTimeStr = formatRecordDateTime(item);
      const dateTimeHtml = dateTimeStr ? `<span class="item-datetime tabular">${escapeHtml(dateTimeStr)}</span>` : '';
      const subParts = [];
      if (fee > 0) subParts.push(`手续费 ¥${fee.toFixed(2)}`);
      if (safeNote) subParts.push(safeNote);
      const subHtml = subParts.length > 0 ? `<div class="item-sub">${subParts.join(' · ')}</div>` : '';

      const balTriggerHtml = buildLedgerBalTriggerHtml(item.id, balAfter, pocketSnap, isBalExpanded);
      const expandedPocketsHtml = isBalExpanded ? buildLedgerExpandedPocketsHtml(item.id, pocketSnap) : '';

      return `<div class="ledger-item" data-id="${item.id}">
        <div class="ledger-item-main">
          <div class="cat-badge" style="background:${cat.color}1a;color:${cat.color}">${iconSvg}</div>
          <div class="item-mid">
            <div class="item-title">
              <span class="item-title-name">${escapeHtml(cat.name)}${badgeHtml}</span>
              ${dateTimeHtml}
            </div>
            ${subHtml}
          </div>
          <div class="item-right">
            <div class="item-amount ${amountCls} tabular">${amountText}</div>
          </div>
        </div>
        <div class="ledger-bal-wrap">${balTriggerHtml}</div>
        ${expandedPocketsHtml}
      </div>`;
    };

    // 按金额排序模式（从大到小 / 从小到大）
    if (ui.ledgerSort === 'amount_desc' || ui.ledgerSort === 'amount_asc') {
      const asc = ui.ledgerSort === 'amount_asc';
      const sorted = filtered.slice().sort((a, b) => {
        const diff = asc ? (a.amount - b.amount) : (b.amount - a.amount);
        return diff !== 0 ? diff : compareRecordsChrono(b, a);
      });
      const title = asc ? '按金额从小到大' : '按金额从大到小';
      listEl.innerHTML = `<div class="ios-section-header">
        <span>${title} · 共 ${sorted.length} 笔</span>
        <button type="button" class="text-link-btn" data-reset-sort="1">恢复按时间</button>
      </div><div class="day-card">${sorted.map((item) => renderRowHtml(item)).join('')}</div>`;
      syncLedgerExpandAllBtn();
      return;
    }

    // 默认按日期分组排序模式
    const records = filtered
      .slice()
      .sort((a, b) => compareRecordsChrono(b, a));

    const groups = new Map();
    for (const r of records) {
      if (!groups.has(r.date)) groups.set(r.date, []);
      groups.get(r.date).push(r);
    }

    const weekNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    let html = '';

    for (const [dateStr, items] of groups.entries()) {
      let dayExp = 0;
      let dayTopup = 0;
      for (const item of items) {
        const s = getRecordSpentAmount(item);
        if (s > 0) dayExp = Math.round((dayExp + s) * 100) / 100;
        if (item.type === 'topup') dayTopup = Math.round((dayTopup + item.amount) * 100) / 100;
      }

      const [y, m, d] = dateStr.split('-').map(Number);
      const wk = weekNames[new Date(y, m - 1, d).getDay()];
      const dayNum = diffDaysInclusive(cycle.startDate, dateStr);

      const parts = [];
      if (dayExp > 0) parts.push(`出 ¥${dayExp.toFixed(2)}`);
      if (dayTopup > 0) parts.push(`入 +¥${dayTopup.toFixed(2)}`);

      html += `<div class="ios-section-header">
        <span>${m}月${d}日 ${wk} · 第${dayNum}天</span>
        <span class="tabular">${parts.join(' · ')}</span>
      </div><div class="day-card">`;

      for (const item of items) {
        html += renderRowHtml(item);
      }

      html += `</div>`;
    }

    listEl.innerHTML = html;
    syncLedgerExpandAllBtn();
  }

  // ==================== Tab 2: 存钱卡（可更换生活费专卡 + 折叠流水 + 多账户联动） ====================
  function renderTxListHtml(acc, ledger, balPrefix) {
    const txList = ledger.chrono.slice().reverse();
    if (txList.length === 0) {
      return `<div class="collapse-empty">暂无变动流水${acc.initialBalance ? `（初始余额 ${formatMoney(acc.initialBalance)}）` : ''}</div>`;
    }
    return `<div class="card-tx-card">` + txList.map((tx) => {
      const isMinus = tx.type === 'withdraw';
      const sign = isMinus ? '-' : '+';
      const balAfter = ledger.balMap.get(tx.id);
      const linkBadge = tx.linkId ? '<span class="link-tag">联动</span>' : '';
      let displayTitle = tx.title;
      if (tx.linkType === 'account_transfer' && tx.peerAccountId) {
        const peer = getAccountById(tx.peerAccountId);
        if (peer) {
          displayTitle = isMinus ? `转出至 ${peer.name}` : `从 ${peer.name} 转入`;
        }
      }
      const dateTimeStr = formatRecordDateTime(tx);
      const dateTimeHtml = dateTimeStr ? `<span class="item-datetime tabular">${escapeHtml(dateTimeStr)}</span>` : '';
      const noteHtml = tx.note ? `<span class="card-tx-note">${escapeHtml(tx.note)}</span>` : '';
      return `<div class="card-tx-row">
        <div class="item-mid">
          <div class="item-title">
            <span class="item-title-name">${escapeHtml(displayTitle)}${linkBadge}</span>
            ${dateTimeHtml}
          </div>
          <div class="card-tx-sub">${noteHtml}<button class="card-tx-del" data-del-acct-tx="${acc.id}|${tx.id}">删除</button></div>
        </div>
        <div class="item-right">
          <div class="item-amount ${isMinus ? 'minus' : 'plus'} tabular">${sign}${tx.amount.toFixed(2)}</div>
          <div class="item-balance-after tabular">${balPrefix} ${formatSignedBalance(balAfter)}</div>
        </div>
      </div>`;
    }).join('') + `</div>`;
  }

  function renderSavingsCard() {
    const primary = getPrimaryAccount();
    const primaryMeta = ACCOUNT_TYPES[primary.type] || ACCOUNT_TYPES.bank;
    const primaryLedger = computeAccountLedger(primary.initialBalance || 0, primary.tx || []);

    // 统计全部账户中通过“结余转存”存下来的总期数和均额
    let rolloverSum = 0;
    let rolloverCount = 0;
    for (const acc of store.accounts) {
      for (const tx of acc.tx || []) {
        if (tx.type === 'rollover') {
          rolloverSum += tx.amount;
          rolloverCount += 1;
        }
      }
    }

    // 渲染顶部「生活费专卡」卡片
    const iconEl = el('primaryCardIcon');
    iconEl.style.background = `${primaryMeta.color}18`;
    iconEl.style.color = primaryMeta.color;
    iconEl.innerHTML = primaryMeta.icon;

    el('primaryCardName').textContent = primary.name;
    el('primaryCardSub').textContent = [primaryMeta.label, primary.note].filter(Boolean).join(' · ');

    const balEl = el('cardTotalBalance');
    balEl.textContent = formatSignedBalance(primaryLedger.balance);
    balEl.classList.toggle('negative', primaryLedger.balance < 0);

    el('cardRolloverCount').textContent = `${rolloverCount} 期`;
    el('cardAvgSaved').textContent = rolloverCount > 0 ? formatMoney(rolloverSum / rolloverCount) : '¥0.00';

    const primaryExpanded = ui.expandedAccountIds.has(primary.id);
    const primaryTxCount = (primary.tx || []).length;
    el('mainCardTxCount').textContent = `${primaryTxCount} 笔`;
    el('mainCardTxToggleLabel').textContent = primaryExpanded ? '收起' : '展开';
    el('mainCardTxChevron').classList.toggle('open', primaryExpanded);
    el('mainCardTxCollapse').classList.toggle('hidden', !primaryExpanded);
    el('cardHistoryList').innerHTML = primaryExpanded ? renderTxListHtml(primary, primaryLedger, '卡余') : '';

    // 渲染消费口袋（微信 / 支付宝 / 银行卡 A/B/C）与其他独立储蓄账户
    const pockets = getPocketAccounts();
    const otherSavings = getSavingsAccounts().filter((a) => a.id !== primary.id);
    let totalAssets = primaryLedger.balance;

    const renderAccountCardHtml = (acc) => {
      const meta = ACCOUNT_TYPES[acc.type] || ACCOUNT_TYPES.other;
      const ledger = computeAccountLedger(acc.initialBalance || 0, acc.tx || []);
      totalAssets = Math.round((totalAssets + ledger.balance) * 100) / 100;

      const isExpanded = ui.expandedAccountIds.has(acc.id);
      const txCount = (acc.tx || []).length;
      const roleNote = isPocketAccount(acc) ? '消费口袋' : '独立储蓄';
      const subText = [meta.label, roleNote, acc.note].filter(Boolean).join(' · ');

      return `<div class="ios-card account-card">
        <div class="account-head">
          <div class="account-head-left">
            <div class="acct-icon-badge" style="background:${meta.color}18;color:${meta.color}">${meta.icon}</div>
            <div class="item-mid">
              <div class="acct-name">${escapeHtml(acc.name)}</div>
              <div class="acct-sub">${escapeHtml(subText)}</div>
            </div>
          </div>
          <div class="acct-balance tabular ${ledger.balance < 0 ? 'negative' : ''}">${formatSignedBalance(ledger.balance)}</div>
        </div>

        <div class="acct-mini-actions">
          <button type="button" class="ios-btn tinted sm flex1" data-acct-transfer="${acc.id}">互转</button>
          <button type="button" class="ios-btn neutral sm flex1" data-acct-adjust="deposit" data-acct-id="${acc.id}">存入</button>
          <button type="button" class="ios-btn neutral sm flex1" data-acct-adjust="withdraw" data-acct-id="${acc.id}">取出</button>
          ${isPocketAccount(acc)
            ? `<button type="button" class="ios-btn neutral sm" data-acct-primary="${acc.id}">设为专卡</button>`
            : `<button type="button" class="ios-btn neutral sm" data-acct-pocket="${acc.id}">转回口袋</button>`}
          <button type="button" class="ios-btn neutral sm" data-acct-edit="${acc.id}">编辑</button>
        </div>

        <button type="button" class="collapse-trigger" data-acct-toggle="${acc.id}">
          <span class="collapse-left">
            <span>账户流水</span>
            <span class="collapse-count tabular">${txCount} 笔</span>
          </span>
          <span class="collapse-right">
            <span>${isExpanded ? '收起' : '展开'}</span>
            <svg class="collapse-chevron ${isExpanded ? 'open' : ''}" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
          </span>
        </button>

        <div class="collapse-body ${isExpanded ? '' : 'hidden'}">${isExpanded ? renderTxListHtml(acc, ledger, '余') : ''}</div>
      </div>`;
    };

    el('pocketAccountsList').innerHTML = pockets.map(renderAccountCardHtml).join('');
    el('otherSavingsHeader').classList.toggle('hidden', otherSavings.length === 0);
    el('otherSavingsAccountsList').innerHTML = otherSavings.map(renderAccountCardHtml).join('');

    const hasOthers = pockets.length > 0 || otherSavings.length > 0;
    el('totalAssetsStrip').classList.toggle('hidden', !hasOthers);
    el('emptyAddAccountBtn').classList.remove('hidden');
    el('allAccountsTotal').textContent = formatSignedBalance(totalAssets);
    el('allAccountsCount').textContent = `共 ${store.accounts.length} 个账户`;
  }

  // ==================== 更换生活费专卡底部抽屉 ====================
  function openPrimaryPicker() {
    const primary = getPrimaryAccount();
    const rowsHtml = store.accounts.map((acc) => {
      const meta = ACCOUNT_TYPES[acc.type] || ACCOUNT_TYPES.other;
      const ledger = computeAccountLedger(acc.initialBalance || 0, acc.tx || []);
      const isCurrent = acc.id === primary.id;
      const checkSvg = isCurrent
        ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
        : '';
      const subText = [meta.label, acc.note].filter(Boolean).join(' · ');

      return `<button type="button" class="picker-cycle-row" data-pick-primary="${acc.id}">
        <div class="account-head-left">
          <div class="acct-icon-badge" style="background:${meta.color}18;color:${meta.color}">${meta.icon}</div>
          <div class="picker-row-left">
            <div class="picker-row-title">${escapeHtml(acc.name)}</div>
            <div class="picker-row-sub">${escapeHtml(subText)}</div>
          </div>
        </div>
        <div class="picker-row-right">
          <div class="picker-row-amount tabular">
            <div class="picker-amt-main">${formatSignedBalance(ledger.balance)}</div>
            <div class="picker-amt-sub">${isCurrent ? '当前专卡' : '点击设为专卡'}</div>
          </div>
          <span class="picker-check">${checkSvg}</span>
        </div>
      </button>`;
    }).join('');

    el('primaryPickerBody').innerHTML = `<div class="picker-group-card">${rowsHtml}</div>`;
    el('primaryPickerModal').classList.remove('hidden');
  }

  function closePrimaryPicker() {
    el('primaryPickerModal').classList.add('hidden');
  }

  // ==================== Tab 3: 统计 ====================
  function renderStats() {
    const cycle = getViewingCycle();
    el('statsCycleTag').textContent = cycle ? cycle.title : '暂无';

    const { totalSpent: total, sorted: sortedCats } = cycle
      ? collectCycleSpendingByCategory(cycle)
      : { totalSpent: 0, sorted: [] };
    el('donutTotalLabel').textContent = formatMoney(total);

    const sideEl = el('donutQuickSummary');
    if (cycle) {
      const m = computeCycleMetrics(cycle);
      const dailyAvg = m.spent / m.usedDays;
      sideEl.innerHTML = `
        <div class="side-stat-line"><span>本期总额</span><strong class="tabular">${formatMoney(m.totalAvailable)}</strong></div>
        <div class="side-stat-line"><span>本期剩余</span><strong class="tabular">${formatSignedBalance(m.remain)}</strong></div>
        <div class="side-stat-line"><span>实际天数</span><strong class="tabular">${m.usedDays} 天</strong></div>
        <div class="side-stat-line"><span>日均支出</span><strong class="tabular">${formatMoney(dailyAvg)}</strong></div>
      `;
    } else {
      sideEl.innerHTML = '<span>开启生活费后显示统计</span>';
    }

    drawDonut(sortedCats, total);

    const rankEl = el('categoryRankList');
    if (sortedCats.length === 0) {
      rankEl.innerHTML = '<div style="text-align:center;color:var(--text-secondary);font-size:12.5px;padding:6px 0;">本期暂无支出</div>';
    } else {
      rankEl.innerHTML = sortedCats.map((c) => `
        <div class="rank-item">
          <div class="rank-top">
            <div>
              <span>${escapeHtml(c.name)}</span>
              <span class="rank-pct tabular">${c.pct.toFixed(1)}%</span>
            </div>
            <strong class="tabular">${formatMoney(c.amount)}</strong>
          </div>
          <div class="rank-bar-bg">
            <div class="rank-bar-fill" style="width:${c.pct.toFixed(1)}%;background:${c.color}"></div>
          </div>
        </div>
      `).join('');
    }

    const compEl = el('cyclesCompareList');
    if (store.cycles.length === 0) {
      compEl.innerHTML = '<div style="text-align:center;color:var(--text-secondary);font-size:12.5px;padding:16px;">暂无历史期数</div>';
    } else {
      compEl.innerHTML = store.cycles.slice().reverse().map((c) => {
        const m = computeCycleMetrics(c);
        const rightText = c.status === 'settled'
          ? `<span class="saved-green tabular">存卡 ${formatMoney(c.savedToCardAmount || 0)}</span>`
          : `<span class="tabular" style="color:var(--accent)">进行中 · 余 ${formatSignedBalance(m.remain)}</span>`;
        return `<div class="compare-row" data-jump-cycle="${c.id}" style="cursor:pointer">
          <div class="compare-top">
            <span>${escapeHtml(c.title)}</span>
            ${rightText}
          </div>
          <div class="compare-bottom tabular">
            <span>${shortDate(c.startDate)}起 · ${m.usedDays}天</span>
            <span>发 ¥${m.totalAvailable.toFixed(0)} · 花 ¥${m.spent.toFixed(2)}</span>
          </div>
        </div>`;
      }).join('');
    }
  }

  function drawDonut(items, total) {
    const canvas = el('donutCanvas');
    const dpr = window.devicePixelRatio || 1;
    const size = 124;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;
    const radius = 46;
    const lineW = 14;

    if (total <= 0 || items.length === 0) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(142, 142, 147, 0.22)';
      ctx.lineWidth = lineW;
      ctx.stroke();
      return;
    }

    let angle = -Math.PI / 2;
    for (const item of items) {
      const slice = (item.amount / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, angle, angle + slice);
      ctx.strokeStyle = item.color;
      ctx.lineWidth = lineW;
      ctx.stroke();
      angle += slice;
    }
  }

  // ==================== Tab 4: 设置 ====================
  function renderSettings() {
    el('statCycleCount').textContent = String(store.cycles.length);
    const totalRecs = store.cycles.reduce((sum, c) => sum + (c.records ? c.records.length : 0), 0);
    el('statRecordCount').textContent = String(totalRecs);
  }

  function renderAll() {
    renderHero();
    renderLedger();
    renderSavingsCard();
    if (el('view-stats')?.classList.contains('active')) {
      renderStats();
    }
    renderSettings();
  }

  // ==================== 快速选期底部抽屉 ====================
  function openCyclePicker() {
    if (store.cycles.length === 0) {
      openCycleSetupModal(false);
      return;
    }

    el('pickerCountBadge').textContent = `共 ${store.cycles.length} 期`;

    const activeCycles = store.cycles.filter((c) => c.status === 'active').slice().reverse();
    const settledCycles = store.cycles.filter((c) => c.status !== 'active').slice().reverse();

    const renderGroup = (title, items) => {
      if (items.length === 0) return '';
      const rowsHtml = items.map((c) => {
        const m = computeCycleMetrics(c);
        const isCurrent = c.id === ui.viewingCycleId;
        const isSettled = c.status === 'settled';
        const dateText = isSettled
          ? `${shortDate(c.startDate)} - ${shortDate(c.settledDate)} · ${m.usedDays}天`
          : `${shortDate(c.startDate)}发放 · 已用 ${m.usedDays}天`;

        const amtClass = isSettled ? 'saved' : (m.remain < 0 ? 'negative' : '');
        const amtMain = isSettled
          ? `存卡 ${formatMoney(c.savedToCardAmount || 0)}`
          : `余 ${formatSignedBalance(m.remain)}`;
        const amtSub = `发 ¥${m.totalAvailable.toFixed(0)} · 花 ¥${m.spent.toFixed(2)}`;
        const checkSvg = isCurrent
          ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
          : '';

        return `<button type="button" class="picker-cycle-row" data-pick-cycle="${c.id}">
          <div class="picker-row-left">
            <div class="picker-row-title">
              ${!isSettled ? '<span class="picker-live-dot"></span>' : ''}
              <span>${escapeHtml(c.title)}</span>
            </div>
            <div class="picker-row-sub tabular">${dateText}</div>
          </div>
          <div class="picker-row-right">
            <div class="picker-row-amount tabular">
              <div class="picker-amt-main ${amtClass}">${amtMain}</div>
              <div class="picker-amt-sub">${amtSub}</div>
            </div>
            <span class="picker-check">${checkSvg}</span>
          </div>
        </button>`;
      }).join('');

      return `<div class="picker-group-label">${title} (${items.length})</div>
        <div class="picker-group-card">${rowsHtml}</div>`;
    };

    el('cyclePickerBody').innerHTML =
      renderGroup('进行中', activeCycles) +
      renderGroup('已结算', settledCycles);

    el('cyclePickerModal').classList.remove('hidden');
  }

  function closeCyclePicker() {
    el('cyclePickerModal').classList.add('hidden');
  }

  // ==================== 分类管理弹窗（增删系统/自定义分类 + 恢复） ====================
  function openCustomCatModal(initialType = null, fromSettings = false) {
    ui.catManageType = (initialType === 'topup' || initialType === 'expense')
      ? initialType
      : (ui.entryType === 'topup' ? 'topup' : 'expense');
    ui.catManageFromSettings = Boolean(fromSettings);
    el('customCatNameInput').value = '';
    ui.customIconKey = 'tag';
    ui.customColor = '#007aff';
    syncCustomCatModalUI();
    el('customCatModal').classList.remove('hidden');
  }

  function syncCustomCatModalUI() {
    const type = ui.catManageType;
    el('catManageExpenseBtn').classList.toggle('active', type === 'expense');
    el('catManageTopupBtn').classList.toggle('active', type === 'topup');

    el('customIconPicker').innerHTML = CUSTOM_ICON_KEYS.map((key) => `
      <button type="button" class="icon-pick-btn ${key === ui.customIconKey ? 'selected' : ''}" data-icon-key="${key}">
        ${ICONS[key]}
      </button>
    `).join('');

    el('customColorPicker').innerHTML = CUSTOM_COLORS.map((hex) => `
      <button type="button" class="color-dot-btn ${hex === ui.customColor ? 'selected' : ''}" data-color="${hex}" style="background:${hex}"></button>
    `).join('');

    const builtInIds = new Set((CATEGORIES[type] || []).map((c) => c.id));
    const activeCats = getCategoriesForType(type);
    el('customCatManageWrap').classList.toggle('hidden', activeCats.length === 0);
    el('customCatManageList').innerHTML = activeCats.map((c) => `
      <span class="custom-chip">
        <span style="color:${c.color}">●</span>
        <span>${escapeHtml(c.name)}</span>
        <button type="button" class="custom-chip-del" data-remove-cat="${c.id}" data-is-builtin="${builtInIds.has(c.id) ? '1' : '0'}" aria-label="移除 ${escapeHtml(c.name)}">✕</button>
      </span>
    `).join('');

    const hiddenBuiltIns = getHiddenBuiltInCategories(type);
    el('hiddenCatRestoreWrap').classList.toggle('hidden', hiddenBuiltIns.length === 0);
    el('hiddenCatRestoreList').innerHTML = hiddenBuiltIns.map((c) => `
      <button type="button" class="custom-chip restorable" data-restore-cat="${c.id}">
        <span style="color:${c.color}">●</span>
        <span>${escapeHtml(c.name)}</span>
        <span class="custom-chip-restore-plus">＋</span>
      </button>
    `).join('');
  }

  function saveCustomCategory() {
    const type = ui.catManageType;
    const name = el('customCatNameInput').value.trim();
    if (!name) {
      showToast('请输入分类名称');
      return;
    }

    const list = getCategoriesForType(type);
    if (list.some((c) => c.name === name)) {
      showToast('这个分类已经存在了');
      return;
    }

    const newCat = {
      id: 'cc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
      name,
      color: ui.customColor,
      iconKey: ui.customIconKey
    };

    if (!Array.isArray(store.customCategories[type])) store.customCategories[type] = [];
    store.customCategories[type].push(newCat);
    if (!ui.catManageFromSettings && ui.entryType === type) {
      ui.selectedCatId = newCat.id;
    }
    saveStore();
    if (ui.catManageFromSettings) {
      el('customCatNameInput').value = '';
      syncCustomCatModalUI();
    } else {
      el('customCatModal').classList.add('hidden');
      syncEntryModalUI();
    }
    showToast(`已添加分类「${name}」`);
  }

  // ==================== 添加 / 编辑 银行卡 / 支付宝 / 微信 ====================
  function openAccountModal(account = null, defaultSetPrimary = false) {
    if (account) {
      ui.editingAccountId = account.id;
      ui.selectedAccountType = account.type || 'bank';
      const isPrimary = account.id === store.primaryCardId;
      ui.selectedAccountRole = isPrimary ? 'savings' : (account.role || 'pocket');
      el('accountModalTitle').textContent = '编辑账户';
      el('accountNameInput').value = account.name || '';
      el('accountInitBalInput').value = account.initialBalance ? String(account.initialBalance) : '';
      el('accountNoteInput').value = account.note || '';
      el('accountRoleWrap').classList.toggle('hidden', isPrimary);
      el('setAsPrimaryCheck').checked = isPrimary;
      el('deleteAccountBtn').classList.toggle('hidden', store.accounts.length <= 1);
    } else {
      ui.editingAccountId = null;
      ui.selectedAccountType = 'bank';
      ui.selectedAccountRole = defaultSetPrimary ? 'savings' : 'pocket';
      el('accountModalTitle').textContent = '添加资产账户';
      el('accountNameInput').value = '';
      el('accountInitBalInput').value = '';
      el('accountNoteInput').value = '';
      el('accountRoleWrap').classList.remove('hidden');
      el('setAsPrimaryCheck').checked = defaultSetPrimary;
      el('deleteAccountBtn').classList.add('hidden');
    }
    syncAccountTypeUI();
    el('accountModal').classList.remove('hidden');
  }

  function syncAccountTypeUI() {
    const meta = ACCOUNT_TYPES[ui.selectedAccountType] || ACCOUNT_TYPES.bank;
    document.querySelectorAll('.acct-type-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.acctType === ui.selectedAccountType);
    });
    document.querySelectorAll('.role-pill-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.acctRole === ui.selectedAccountRole);
    });
    el('accountNameInput').placeholder = meta.placeholder;

    const editingPrimary = ui.editingAccountId && ui.editingAccountId === store.primaryCardId;
    el('setAsPrimaryWrap').classList.toggle('hidden', editingPrimary || ui.selectedAccountRole === 'pocket');
  }

  function saveAccount() {
    const name = el('accountNameInput').value.trim();
    if (!name) {
      showToast('请输入账户名称');
      return;
    }
    const initBal = safeRoundAmount(el('accountInitBalInput').value || 0);
    const note = el('accountNoteInput').value.trim();
    const setAsPrimary = el('setAsPrimaryCheck').checked;
    const role = setAsPrimary ? 'savings' : ui.selectedAccountRole;
    let savedId = ui.editingAccountId;

    if (ui.editingAccountId) {
      const acc = getAccountById(ui.editingAccountId);
      if (acc) {
        // 如果这是最后一个消费口袋，不允许改为独立储蓄
        if (role === 'savings' && isPocketAccount(acc) && getPocketAccounts().length <= 1) {
          showToast('至少需要保留 1 个本期消费口袋');
          return;
        }
        acc.type = ui.selectedAccountType;
        acc.role = acc.id === store.primaryCardId ? 'savings' : role;
        acc.name = name;
        acc.initialBalance = initBal;
        acc.note = note;
      }
      if (setAsPrimary) {
        store.primaryCardId = ui.editingAccountId;
        if (acc) acc.role = 'savings';
      }
      showToast('账户已更新');
    } else {
      const newAcc = {
        id: 'acc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        type: ui.selectedAccountType,
        role,
        name,
        note,
        initialBalance: initBal,
        tx: []
      };
      store.accounts.push(newAcc);
      savedId = newAcc.id;
      if (setAsPrimary) {
        store.primaryCardId = newAcc.id;
        newAcc.role = 'savings';
      }
      showToast(setAsPrimary ? `已添加「${name}」并设为往期专卡` : `已添加「${name}」`);
    }

    // 确保默认发放口袋有效
    getDefaultReceiveAccount();
    saveStore();
    el('accountModal').classList.add('hidden');
    renderAll();

    if (ui.returnToTransferAfterAccountAdd) {
      ui.returnToTransferAfterAccountAdd = false;
      if (!getAccountById(ui.transferFromAccountId) || ui.transferFromAccountId === savedId) {
        ui.transferFromAccountId = store.accounts.find((a) => a.id !== savedId)?.id || savedId;
      }
      ui.transferToAccountId = savedId;
      syncEntryModalUI();
    }
  }

  function getNextCycleNumber() {
    let maxNum = store.cycles.length;
    for (const c of store.cycles) {
      const m = String(c.title || '').match(/第\s*(\d+)\s*期/);
      if (m) maxNum = Math.max(maxNum, Number(m[1]));
    }
    return maxNum + 1;
  }

  function safeRoundAmount(raw) {
    const n = Number(raw);
    if (!Number.isFinite(n)) return 0;
    return Math.round(n * 100) / 100;
  }

  // ==================== 开启/修改周期（生活费直接发放到指定消费口袋，默认微信） ====================
  function syncCycleInitTx(cycle, receiveAccId, createdTimeStr = null) {
    const initLinkId = 'cyc_init_' + cycle.id;
    removeLinkedAccountTx(initLinkId);
    const targetAcc = getAccountById(receiveAccId) || getDefaultReceiveAccount();
    if (!targetAcc) return;
    if (!Array.isArray(targetAcc.tx)) targetAcc.tx = [];
    targetAcc.tx.push({
      id: 'atx_init_' + cycle.id,
      linkId: initLinkId,
      linkedCycleId: cycle.id,
      subtype: 'cycle_init',
      type: 'deposit',
      title: `${cycle.title}发放`,
      note: '',
      amount: Number(cycle.initialAmount || 0),
      date: cycle.startDate,
      time: createdTimeStr || '00:00',
      createdAt: 1
    });
  }

  function populatePocketSelect(selectEl, selectedId = '') {
    const pockets = getPocketAccounts();
    const otherSavings = getSavingsAccounts().filter((a) => a.id !== store.primaryCardId);
    const candidates = [...pockets, ...otherSavings];
    const placeholder = '<option value="">请选择发放账户</option>';
    const options = candidates.map((a) => {
      const suffix = isPocketAccount(a) ? '' : '（将转回消费口袋）';
      return `<option value="${a.id}">${escapeHtml(a.name)}${suffix}</option>`;
    }).join('');
    selectEl.innerHTML = placeholder + options;
    if (selectedId && candidates.some((a) => a.id === selectedId)) {
      selectEl.value = selectedId;
    } else {
      selectEl.value = '';
    }
  }

  function openCycleSetupModal(editExisting = false) {
    ui.editingCycleMode = editExisting;
    const current = getViewingCycle();

    if (editExisting && current) {
      el('cycleModalTitle').textContent = '编辑本期生活费';
      el('cycleModalSubtitle').textContent = '修改发放金额、到账账户、日期或名称';
      el('cycleAmountInput').value = String(current.initialAmount);
      el('cycleStartInput').value = current.startDate;
      el('cycleTitleInput').value = current.title;
      populatePocketSelect(el('cycleReceiveAccountSelect'), current.receiveAccountId || '');
      el('saveCycleModalBtn').textContent = '保存';
      el('deleteCycleBtn').classList.remove('hidden');
    } else {
      const nextNum = getNextCycleNumber();
      el('cycleModalTitle').textContent = `开启第 ${nextNum} 期生活费`;
      el('cycleModalSubtitle').textContent = '输入本次发放金额，并手动选择到账账户';
      el('cycleAmountInput').value = '';
      el('cycleStartInput').value = formatTodayStr();
      el('cycleTitleInput').value = `第 ${nextNum} 期生活费`;
      // 不套用上一期或默认账户，每期由用户手动选择发放地
      populatePocketSelect(el('cycleReceiveAccountSelect'), '');
      el('saveCycleModalBtn').textContent = '开启';
      el('deleteCycleBtn').classList.add('hidden');
    }

    el('cycleSetupModal').classList.remove('hidden');
  }

  function saveCycleSetup() {
    const amount = safeRoundAmount(el('cycleAmountInput').value || 0);
    const startDate = el('cycleStartInput').value || formatTodayStr();
    const title = el('cycleTitleInput').value.trim() || `第 ${getNextCycleNumber()} 期生活费`;
    const receiveAccountId = el('cycleReceiveAccountSelect').value;

    if (amount <= 0) {
      showToast('请输入大于 0 的金额');
      return;
    }
    if (!receiveAccountId) {
      showToast('请先手动选择生活费发放到哪个账户');
      el('cycleReceiveAccountSelect').focus();
      return;
    }
    const chosenRecvAcc = getAccountById(receiveAccountId);
    if (chosenRecvAcc && chosenRecvAcc.id !== store.primaryCardId) {
      chosenRecvAcc.role = 'pocket';
    }

    if (ui.editingCycleMode) {
      const current = getViewingCycle();
      if (current) {
        current.initialAmount = amount;
        current.startDate = startDate;
        current.title = title;
        current.receiveAccountId = receiveAccountId;
        if (current.status === 'active' || store.accounts.some((a) => (a.tx || []).some((t) => t.linkId === 'cyc_init_' + current.id))) {
          syncCycleInitTx(current, receiveAccountId);
        }
        reconcileSettledCycleRollover(current);
        showToast('已更新本期信息');
      }
    } else {
      const newCycle = {
        id: 'cyc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        title,
        initialAmount: amount,
        receiveAccountId,
        startDate,
        status: 'active',
        settledDate: null,
        savedToCardAmount: 0,
        records: []
      };
      store.cycles.push(newCycle);
      syncCycleInitTx(newCycle, receiveAccountId, formatTimeStr());
      ui.viewingCycleId = newCycle.id;
      ui.selectedEntryAccountId = receiveAccountId;
      ui.expandedLedgerBalIds.clear();
      showToast(`已新开 ${title}，¥${amount.toFixed(0)} 已入账「${chosenRecvAcc ? chosenRecvAcc.name : ''}」`);
    }

    saveStore();
    el('cycleSetupModal').classList.add('hidden');
    renderAll();
  }

  // ==================== 结算并一键归集各消费口袋余额到往期专卡 ====================
  function renderSettleSweepList() {
    const wrap = el('settleSweepWrap');
    const listEl = el('settleSweepList');
    if (ui.settleSweepItems.length === 0) {
      wrap.classList.add('hidden');
      listEl.innerHTML = '';
      return;
    }
    wrap.classList.remove('hidden');
    listEl.innerHTML = ui.settleSweepItems.map((item, idx) => `
      <div class="settle-sweep-row ${item.checked ? '' : 'unchecked'}">
        <label class="sweep-left">
          <input type="checkbox" data-sweep-check="${idx}" ${item.checked ? 'checked' : ''} />
          <span class="sweep-name">${escapeHtml(item.name)}</span>
        </label>
        <div class="sweep-amt-box">
          <span class="fee-yen">¥</span>
          <input type="number" inputmode="decimal" step="0.01" min="0" data-sweep-amt="${idx}" value="${item.amount}" ${item.checked ? '' : 'disabled'} />
        </div>
      </div>
    `).join('');
  }

  function syncSettleSweepTotal() {
    if (ui.settleSweepItems.length === 0) return;
    let sum = 0;
    for (const item of ui.settleSweepItems) {
      if (item.checked) {
        sum = Math.round((sum + Math.max(0, safeRoundAmount(item.amount))) * 100) / 100;
      }
    }
    el('settleSaveCardInput').value = sum > 0 ? String(sum) : '0';
  }

  function openSettleModal() {
    const cycle = getViewingCycle();
    if (!cycle || cycle.status !== 'active') return;

    const m = computeCycleMetrics(cycle);
    el('settleSummaryLine').textContent = `${cycle.title} · 已使用 ${m.usedDays} 天`;
    el('settleTotalText').textContent = formatMoney(m.totalAvailable);
    el('settleSpentText').textContent = formatMoney(m.spent);
    el('settleRemainText').textContent = formatSignedBalance(m.remain);

    // 扫描所有「本期消费口袋」当前正余额，默认全选一键清零归集（支持取消勾选或微调转出金额）
    const pockets = getPocketAccounts();
    ui.settleSweepItems = [];
    for (const acc of pockets) {
      const bal = computeAccountLedger(acc.initialBalance || 0, acc.tx || []).balance;
      if (bal > 0.004) {
        ui.settleSweepItems.push({
          accountId: acc.id,
          name: acc.name,
          balance: bal,
          checked: true,
          amount: String(bal)
        });
      }
    }
    renderSettleSweepList();

    if (ui.settleSweepItems.length > 0) {
      syncSettleSweepTotal();
      el('settleSaveCardInput').readOnly = true;
    } else {
      const defaultSave = m.remain > 0 ? m.remain : 0;
      el('settleSaveCardInput').value = defaultSave > 0 ? String(defaultSave) : '0';
      el('settleSaveCardInput').readOnly = false;
    }

    const primary = getPrimaryAccount();
    const targetField = el('settleTargetField');
    const selectEl = el('settleAccountSelect');
    targetField.classList.remove('hidden');
    const savingsList = getSavingsAccounts();
    const targets = savingsList.length > 0 ? savingsList : store.accounts;
    selectEl.innerHTML = targets.map((a) => {
      const tag = a.id === primary.id ? ' (专卡)' : '';
      return `<option value="${a.id}">${escapeHtml(a.name)}${tag}</option>`;
    }).join('');
    selectEl.value = primary.id;

    const hasOtherActive = store.cycles.some((c) => c.id !== cycle.id && c.status === 'active');
    el('autoStartNextCheck').checked = !hasOtherActive;
    el('nextCycleInlineFields').classList.toggle('hidden', hasOtherActive);
    el('nextCycleAmountInput').value = '';
    // 不继承上一期，由用户手动选择下期发放到哪个账户
    populatePocketSelect(el('nextCycleReceiveSelect'), '');

    el('settleModal').classList.remove('hidden');
  }

  function confirmSettleCycle() {
    const cycle = getViewingCycle();
    if (!cycle) return;

    const startNext = el('autoStartNextCheck').checked;
    const nextAmt = startNext ? safeRoundAmount(el('nextCycleAmountInput').value || 0) : 0;
    const nextRecvId = startNext ? el('nextCycleReceiveSelect').value : '';
    if (startNext && nextAmt <= 0) {
      showToast('请输入大于 0 的下期发放金额');
      el('nextCycleAmountInput').focus();
      return;
    }
    if (startNext && !nextRecvId) {
      showToast('请先手动选择下期生活费发放到哪个账户');
      el('nextCycleReceiveSelect').focus();
      return;
    }

    const m = computeCycleMetrics(cycle);
    const today = formatTodayStr();
    const nowTime = formatTimeStr();
    const nowTs = Date.now();
    const targetAcc = getAccountById(el('settleAccountSelect').value) || getPrimaryAccount();
    const settleLinkId = 'stl_' + nowTs;

    // 逐个从勾选的消费口袋扣除归集金额
    const sweepDetails = [];
    let sweepTotal = 0;
    if (ui.settleSweepItems.length > 0) {
      for (let i = 0; i < ui.settleSweepItems.length; i++) {
        const item = ui.settleSweepItems[i];
        if (!item.checked) continue;
        const amt = Math.max(0, safeRoundAmount(item.amount));
        if (amt <= 0) continue;
        const acc = getAccountById(item.accountId);
        if (!acc || acc.id === targetAcc.id) continue;
        if (!Array.isArray(acc.tx)) acc.tx = [];
        acc.tx.push({
          id: 'atx_stl_' + nowTs + '_' + i,
          linkId: settleLinkId,
          subtype: 'rollover_out',
          cycleId: cycle.id,
          type: 'withdraw',
          title: `结算归集至 ${targetAcc.name}`,
          note: cycle.title,
          amount: amt,
          date: today,
          time: nowTime,
          createdAt: nowTs
        });
        sweepTotal = Math.round((sweepTotal + amt) * 100) / 100;
        sweepDetails.push(`${acc.name}¥${amt.toFixed(2).replace(/\.00$/, '')}`);
      }
    }

    const saveAmount = ui.settleSweepItems.length > 0
      ? sweepTotal
      : Math.max(0, safeRoundAmount(el('settleSaveCardInput').value || 0));

    cycle.status = 'settled';
    cycle.settledDate = today;
    cycle.savedToCardAmount = saveAmount;
    cycle.savedToAccountId = targetAcc.id;
    cycle.savedToAccountName = targetAcc.name;
    cycle.settleLinkId = settleLinkId;

    if (saveAmount > 0) {
      if (!Array.isArray(targetAcc.tx)) targetAcc.tx = [];
      const breakdownNote = sweepDetails.length > 0
        ? `${sweepDetails.join(' + ')} (${m.usedDays}天)`
        : `发¥${m.totalAvailable.toFixed(0)} · 花¥${m.spent.toFixed(2)} (${m.usedDays}天)`;
      targetAcc.tx.push({
        id: 'ctx_' + nowTs,
        linkId: sweepDetails.length > 0 ? settleLinkId : null,
        type: 'rollover',
        cycleId: cycle.id,
        title: `${cycle.title}结余归集`,
        note: breakdownNote,
        amount: saveAmount,
        date: today,
        time: nowTime,
        createdAt: nowTs
      });
    }

    if (startNext) {
      const nextRecvAcc = getAccountById(nextRecvId);
      if (nextRecvAcc && nextRecvAcc.id !== store.primaryCardId) {
        nextRecvAcc.role = 'pocket';
      }
      const nextNum = getNextCycleNumber();
      const newCycle = {
        id: 'cyc_' + (nowTs + 1),
        title: `第 ${nextNum} 期生活费`,
        initialAmount: nextAmt,
        receiveAccountId: nextRecvId,
        startDate: today,
        status: 'active',
        settledDate: null,
        savedToCardAmount: 0,
        records: []
      };
      store.cycles.push(newCycle);
      syncCycleInitTx(newCycle, nextRecvId, nowTime);
      ui.viewingCycleId = newCycle.id;
      ui.selectedEntryAccountId = nextRecvId;
      ui.expandedLedgerBalIds.clear();
    }

    saveStore();
    el('settleModal').classList.add('hidden');
    renderAll();
    showToast(saveAmount > 0 ? `已归集 ¥${saveAmount.toFixed(2)} 到「${targetAcc.name}」` : '已完成本期结算');
  }

  // ==================== 记一笔 & 统一账户互转（含内部调拨与可选手续费） ====================
  function getTransferScope(fromAcc, toAcc) {
    if (!fromAcc || !toAcc) return 'internal';
    const fromPocket = isPocketAccount(fromAcc);
    const toPocket = isPocketAccount(toAcc);
    if (fromPocket && toPocket) return 'internal';
    if (fromPocket && !toPocket) return 'to_savings';
    if (!fromPocket && toPocket) return 'from_savings';
    return 'savings_only';
  }

  function ensureValidTransferPair(preferFromId = null, preferToId = null) {
    if (store.accounts.length === 0) return;
    if (preferFromId && getAccountById(preferFromId)) {
      ui.transferFromAccountId = preferFromId;
    } else if (!getAccountById(ui.transferFromAccountId)) {
      ui.transferFromAccountId = getDefaultReceiveAccount().id;
    }
    if (preferToId && getAccountById(preferToId) && preferToId !== ui.transferFromAccountId) {
      ui.transferToAccountId = preferToId;
    } else if (store.accounts.length >= 2) {
      if (!getAccountById(ui.transferToAccountId) || ui.transferToAccountId === ui.transferFromAccountId) {
        const otherPocket = getPocketAccounts().find((a) => a.id !== ui.transferFromAccountId);
        const other = otherPocket || store.accounts.find((a) => a.id !== ui.transferFromAccountId);
        ui.transferToAccountId = other ? other.id : ui.transferFromAccountId;
      }
    } else {
      ui.transferToAccountId = ui.transferFromAccountId;
    }
  }

  function openEntryModal(record = null, preset = null) {
    const isTransferPreset = !record && preset?.entryType === 'transfer';
    const cycle = getViewingCycle();
    if (!cycle && !isTransferPreset) {
      showToast('请先开启第 1 期生活费');
      openCycleSetupModal(false);
      return;
    }

    if (record) {
      ui.editingRecordId = record.id;
      if (record.isTransfer || record.type === 'transfer_internal' || record.type === 'transfer_to_savings') {
        ui.entryType = 'transfer';
        const fallbackFrom = record.fromAccountId || (record.transferDirection === 'to_account' ? getDefaultReceiveAccount().id : record.linkedAccountId);
        const fallbackTo = record.toAccountId || (record.transferDirection === 'to_account' ? record.linkedAccountId : getDefaultReceiveAccount().id);
        ensureValidTransferPair(fallbackFrom, fallbackTo);
        el('transferFeeInput').value = record.fee > 0 ? String(record.fee) : '';
      } else {
        ui.entryType = record.type;
        ui.selectedCatId = record.categoryId;
        ui.selectedEntryAccountId = (record.accountId && getAccountById(record.accountId))
          ? record.accountId
          : (cycle?.receiveAccountId || getDefaultReceiveAccount().id);
        el('transferFeeInput').value = '';
      }
      ui.expr = String(record.amount);
      el('noteInput').value = record.note || '';
      el('dateInput').value = record.date;
      el('timeInput').value = getRecordTimeStr(record) || formatTimeStr();
      el('deleteEntryBtn').classList.remove('hidden');
      el('sheetRightSpacer').classList.add('hidden');
    } else {
      ui.editingRecordId = null;
      ui.entryType = preset?.entryType || 'expense';
      ui.selectedCatId = getCategoriesForType('expense')[0].id;
      // 每次新记一笔都默认回到「当前这期生活费的实际发放账户」，不沿用上一笔临时切换过的账户
      const cycleRecvAcc = cycle?.receiveAccountId ? getAccountById(cycle.receiveAccountId) : null;
      const defaultPocketId = (cycleRecvAcc && isPocketAccount(cycleRecvAcc))
        ? cycleRecvAcc.id
        : (getPocketAccounts()[0]?.id || getDefaultReceiveAccount().id);
      ui.selectedEntryAccountId = defaultPocketId;
      ensureValidTransferPair(preset?.fromAccountId || defaultPocketId, preset?.toAccountId || null);
      el('transferFeeInput').value = '';
      ui.expr = '';
      el('noteInput').value = '';
      el('dateInput').value = formatTodayStr();
      el('timeInput').value = formatTimeStr();
      el('deleteEntryBtn').classList.add('hidden');
      el('sheetRightSpacer').classList.remove('hidden');
    }

    syncEntryModalUI();
    el('entryModal').classList.remove('hidden');
  }

  function closeEntryModal() {
    el('entryModal').classList.add('hidden');
  }

  function syncEntryModalUI() {
    const isTransfer = ui.entryType === 'transfer';
    el('typeExpenseBtn').classList.toggle('active', ui.entryType === 'expense');
    el('typeTopupBtn').classList.toggle('active', ui.entryType === 'topup');
    el('typeTransferBtn').classList.toggle('active', isTransfer);

    el('categoryGrid').classList.toggle('hidden', isTransfer);
    el('entryAccountBar').classList.toggle('hidden', isTransfer);
    el('transferPanel').classList.toggle('hidden', !isTransfer);

    if (isTransfer) {
      ensureValidTransferPair();
      const hasTwo = store.accounts.length >= 2;
      el('transferPairControls').classList.toggle('hidden', !hasTwo);
      el('transferNeedMoreHint').classList.toggle('hidden', hasTwo);

      if (hasTwo) {
        // 先列消费口袋，再列专卡/独立储蓄，一目了然
        const ordered = [...getPocketAccounts(), ...getSavingsAccounts()];
        const opts = ordered.map((a) => {
          const suffix = a.id === store.primaryCardId ? '（专卡）' : (isPocketAccount(a) ? '' : '（储蓄）');
          return `<option value="${a.id}">${escapeHtml(a.name)}${suffix}</option>`;
        }).join('');
        el('transferFromSelect').innerHTML = opts;
        el('transferToSelect').innerHTML = opts;
        el('transferFromSelect').value = ui.transferFromAccountId;
        el('transferToSelect').value = ui.transferToAccountId;

        const fromAcc = getAccountById(ui.transferFromAccountId);
        const toAcc = getAccountById(ui.transferToAccountId);
        const fromBal = fromAcc ? computeAccountLedger(fromAcc.initialBalance || 0, fromAcc.tx || []).balance : 0;
        const toBal = toAcc ? computeAccountLedger(toAcc.initialBalance || 0, toAcc.tx || []).balance : 0;
        el('transferFromBal').textContent = `当前余 ${formatSignedBalance(fromBal)}`;
        el('transferToBal').textContent = `当前余 ${formatSignedBalance(toBal)}`;

        const scope = getTransferScope(fromAcc, toAcc);
        const scopeBadge = el('transferScopeBadge');
        scopeBadge.classList.remove('savings', 'neutral');
        if (scope === 'internal') {
          scopeBadge.textContent = '生活费内部调拨 · 不计入已花';
        } else if (scope === 'to_savings') {
          scopeBadge.textContent = '提前转存专卡 · 不计入日常消费';
          scopeBadge.classList.add('savings');
        } else if (scope === 'from_savings') {
          scopeBadge.textContent = '从专卡转入本期生活费';
          scopeBadge.classList.add('savings');
        } else {
          scopeBadge.textContent = '储蓄账户互转 · 不影响本期生活费';
          scopeBadge.classList.add('neutral');
        }
      }
    } else {
      const cats = getCategoriesForType(ui.entryType);
      let renderCats = cats;
      if (ui.editingRecordId && !cats.some((c) => c.id === ui.selectedCatId)) {
        const cycle = getViewingCycle();
        const oldRec = (cycle?.records || []).find((r) => r.id === ui.editingRecordId);
        if (oldRec && oldRec.categoryId === ui.selectedCatId) {
          renderCats = [...cats, getCategoryInfo(ui.entryType, oldRec.categoryId, oldRec.categoryName, oldRec)];
        } else {
          ui.selectedCatId = cats[0].id;
        }
      } else if (!cats.some((c) => c.id === ui.selectedCatId)) {
        ui.selectedCatId = cats[0].id;
      }

      el('categoryGrid').innerHTML = renderCats.map((c) => `
        <button type="button" class="cat-option ${c.id === ui.selectedCatId ? 'selected' : ''}" data-cat="${c.id}">
          <span class="cat-option-icon">${getCategoryIconSvg(c)}</span>
          <span class="cat-option-label">${escapeHtml(c.name)}</span>
        </button>
      `).join('') + `
        <button type="button" class="cat-option add-custom" data-add-custom="1">
          <span class="cat-option-icon">${ICONS.plus}</span>
          <span class="cat-option-label">管理分类</span>
        </button>
      `;

      // 渲染付款/入账口袋横向胶囊条
      const pockets = getPocketAccounts();
      if (!pockets.some((a) => a.id === ui.selectedEntryAccountId) && pockets.length > 0) {
        ui.selectedEntryAccountId = pockets[0].id;
      }
      el('entryAccountLabel').textContent = ui.entryType === 'expense' ? '付款' : '入账';
      el('entryAccountPills').innerHTML = pockets.map((acc) => {
        const bal = computeAccountLedger(acc.initialBalance || 0, acc.tx || []).balance;
        const selected = acc.id === ui.selectedEntryAccountId;
        return `<button type="button" class="entry-acct-pill ${selected ? 'selected' : ''}" data-entry-acct="${acc.id}">
          <span>${escapeHtml(acc.name)}</span>
          <span class="entry-acct-pill-bal tabular">${formatSignedBalance(bal)}</span>
        </button>`;
      }).join('');
    }

    updateAmountDisplay();
  }

  function evaluateExpr(exprStr) {
    if (!exprStr) return 0;
    const cleaned = exprStr.replace(/[+-]$/, '');
    if (!cleaned) return 0;
    const tokens = cleaned.match(/[+-]?\d+(\.\d+)?/g);
    if (!tokens) return 0;
    return Math.round(tokens.reduce((acc, t) => acc + Number(t), 0) * 100) / 100;
  }

  function hasEvaluableExpr(exprStr) {
    return /\d+(\.\d*)?[+-]\d+(\.\d*)?$/.test(exprStr);
  }

  function getAccountBaseBalanceExcludingLink(acc, excludeLinkId) {
    if (!acc) return 0;
    const filteredTx = excludeLinkId
      ? (acc.tx || []).filter((t) => t.linkId !== excludeLinkId)
      : (acc.tx || []);
    return computeAccountLedger(acc.initialBalance || 0, filteredTx).balance;
  }

  function updateAmountDisplay() {
    const hasOp = /[+-]/.test(ui.expr.slice(1));
    el('exprPreview').textContent = hasOp ? ui.expr : '';
    const val = evaluateExpr(ui.expr);
    el('amountDisplay').textContent = !ui.expr
      ? '¥0'
      : hasOp
        ? '¥' + val.toFixed(2).replace(/\.00$/, '')
        : '¥' + ui.expr;
    el('submitKeyBtn').textContent = hasEvaluableExpr(ui.expr) ? '=' : '完成';

    const hintEl = el('afterBalanceHint');
    const cycle = getViewingCycle();
    const oldRec = (cycle && ui.editingRecordId)
      ? (cycle.records || []).find((r) => r.id === ui.editingRecordId)
      : null;

    if (ui.entryType === 'transfer') {
      if (store.accounts.length < 2) {
        hintEl.textContent = '需至少 2 个账户才能互转';
        hintEl.classList.remove('over');
        return;
      }
      const fromAcc = getAccountById(ui.transferFromAccountId);
      const toAcc = getAccountById(ui.transferToAccountId);
      if (!fromAcc || !toAcc) return;
      if (fromAcc.id === toAcc.id) {
        hintEl.textContent = '请选择两个不同的账户';
        hintEl.classList.add('over');
        return;
      }
      const fee = Math.max(0, safeRoundAmount(el('transferFeeInput').value || 0));
      const baseFrom = getAccountBaseBalanceExcludingLink(fromAcc, oldRec?.linkId);
      const baseTo = getAccountBaseBalanceExcludingLink(toAcc, oldRec?.linkId);
      const nextFrom = Math.round((baseFrom - val - fee) * 100) / 100;
      const nextTo = Math.round((baseTo + val) * 100) / 100;
      const feeNote = fee > 0 ? `（含费¥${fee.toFixed(2)}）` : '';
      hintEl.textContent = `${fromAcc.name}余 ${formatSignedBalance(nextFrom)} · ${toAcc.name}余 ${formatSignedBalance(nextTo)}${feeNote}`;
      hintEl.classList.toggle('over', nextFrom < 0 || nextTo < 0);
      return;
    }

    if (!cycle) {
      hintEl.textContent = '尚未开启生活费周期';
      hintEl.classList.add('over');
      return;
    }

    let baseCycleRemain = computeCycleMetrics(cycle).remain;
    if (oldRec) {
      baseCycleRemain = Math.round((baseCycleRemain - getRecordBalanceDelta(oldRec)) * 100) / 100;
    }
    const nextRemain = Math.round((baseCycleRemain + (ui.entryType === 'expense' ? -val : val)) * 100) / 100;

    const chosenAcct = getAccountById(ui.selectedEntryAccountId);
    if (chosenAcct) {
      const baseAcctBal = getAccountBaseBalanceExcludingLink(chosenAcct, oldRec?.linkId);
      const nextAcctBal = Math.round((baseAcctBal + (ui.entryType === 'expense' ? -val : val)) * 100) / 100;
      hintEl.textContent = `${chosenAcct.name}余 ${formatSignedBalance(nextAcctBal)} · 本期余 ${formatSignedBalance(nextRemain)}`;
      hintEl.classList.toggle('over', nextRemain < 0 || nextAcctBal < 0);
    } else {
      hintEl.textContent = `变动后余 ${formatSignedBalance(nextRemain)}`;
      hintEl.classList.toggle('over', nextRemain < 0);
    }
  }

  function handleKeypad(key) {
    if (key === 'today') {
      el('dateInput').value = formatTodayStr();
      el('timeInput').value = formatTimeStr();
      showToast('已设为现在');
      return;
    }
    if (key === 'del') {
      ui.expr = ui.expr.slice(0, -1);
      updateAmountDisplay();
      return;
    }
    if (key === 'ok') {
      if (hasEvaluableExpr(ui.expr)) {
        const res = evaluateExpr(ui.expr);
        ui.expr = res > 0 ? String(res) : '';
        updateAmountDisplay();
        return;
      }
      saveEntryRecord();
      return;
    }
    if (key === '+' || key === '-') {
      if (!ui.expr) return;
      ui.expr = /[+-]$/.test(ui.expr) ? ui.expr.slice(0, -1) + key : ui.expr + key;
      updateAmountDisplay();
      return;
    }
    if (key === '.') {
      const last = ui.expr.split(/[+-]/).pop();
      if (last.includes('.')) return;
      ui.expr += last === '' ? '0.' : '.';
      updateAmountDisplay();
      return;
    }
    const last = ui.expr.split(/[+-]/).pop();
    if (last.includes('.') && last.split('.')[1].length >= 2) return;
    if (last.length >= 8) return;
    if (last === '0' && key === '0') return;
    ui.expr = (last === '0' && key !== '.') ? ui.expr.slice(0, -1) + key : ui.expr + key;
    updateAmountDisplay();
  }

  function saveEntryRecord() {
    const amount = evaluateExpr(ui.expr);
    if (amount <= 0) {
      showToast('请输入大于 0 的金额');
      return;
    }

    const dateVal = el('dateInput').value || formatTodayStr();
    const rawTimeVal = el('timeInput').value;
    const noteVal = el('noteInput').value.trim();

    const cycle = getViewingCycle();
    const existingIdx = (cycle && ui.editingRecordId)
      ? (cycle.records || []).findIndex((r) => r.id === ui.editingRecordId)
      : -1;
    const oldRec = existingIdx !== -1 ? cycle.records[existingIdx] : null;
    const nowTs = oldRec ? oldRec.createdAt : Date.now();
    const timeVal = rawTimeVal || (oldRec ? getRecordTimeStr(oldRec) : '') || formatTimeStr();

    // 统一互转（含口袋内部调拨、提前存专卡、从专卡借入、储蓄账户间互转 + 可选手动手续费）
    if (ui.entryType === 'transfer') {
      if (store.accounts.length < 2) {
        showToast('请先添加至少两个账户再互转');
        return;
      }
      const fromAcc = getAccountById(ui.transferFromAccountId);
      const toAcc = getAccountById(ui.transferToAccountId);
      if (!fromAcc || !toAcc) {
        showToast('请选择有效的转出和转入账户');
        return;
      }
      if (fromAcc.id === toAcc.id) {
        showToast('转出和转入不能是同一个账户');
        return;
      }

      const fee = Math.max(0, safeRoundAmount(el('transferFeeInput').value || 0));
      const scope = getTransferScope(fromAcc, toAcc);
      if (scope !== 'savings_only' && !cycle) {
        showToast('请先开启一期生活费');
        return;
      }

      if (oldRec?.linkId) {
        removeLinkedAccountTx(oldRec.linkId);
      }

      const linkId = oldRec?.linkId || ('tr_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6));
      if (!Array.isArray(fromAcc.tx)) fromAcc.tx = [];
      if (!Array.isArray(toAcc.tx)) toAcc.tx = [];

      fromAcc.tx.push({
        id: 'atx_' + nowTs + '_out',
        linkId,
        linkType: 'account_transfer',
        linkedCycleId: scope !== 'savings_only' && cycle ? cycle.id : null,
        peerAccountId: toAcc.id,
        type: 'withdraw',
        title: `转出至 ${toAcc.name}`,
        note: noteVal,
        amount,
        date: dateVal,
        time: timeVal,
        createdAt: nowTs
      });

      if (fee > 0) {
        fromAcc.tx.push({
          id: 'atx_' + nowTs + '_fee',
          linkId,
          linkType: 'account_transfer',
          subtype: 'transfer_fee',
          linkedCycleId: scope !== 'savings_only' && cycle ? cycle.id : null,
          peerAccountId: toAcc.id,
          type: 'withdraw',
          title: '提现手续费',
          note: `转至 ${toAcc.name}${noteVal ? ' · ' + noteVal : ''}`,
          amount: fee,
          date: dateVal,
          time: timeVal,
          createdAt: nowTs + 1
        });
      }

      toAcc.tx.push({
        id: 'atx_' + nowTs + '_in',
        linkId,
        linkType: 'account_transfer',
        linkedCycleId: scope !== 'savings_only' && cycle ? cycle.id : null,
        peerAccountId: fromAcc.id,
        type: 'deposit',
        title: `从 ${fromAcc.name} 转入`,
        note: noteVal,
        amount,
        date: dateVal,
        time: timeVal,
        createdAt: nowTs
      });

      if (scope !== 'savings_only' && cycle) {
        if (!Array.isArray(cycle.records)) cycle.records = [];
        const recType = scope === 'internal'
          ? 'transfer_internal'
          : (scope === 'to_savings' ? 'transfer_to_savings' : 'topup');
        const cycleRec = {
          id: oldRec ? oldRec.id : ('rec_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)),
          linkId,
          isTransfer: true,
          transferScope: scope,
          fromAccountId: fromAcc.id,
          toAccountId: toAcc.id,
          linkedAccountId: scope === 'to_savings' ? toAcc.id : fromAcc.id,
          type: recType,
          categoryId: scope === 'internal' ? 'transfer_internal' : (scope === 'to_savings' ? 'transfer_out' : 'transfer_in'),
          categoryName: `${fromAcc.name} → ${toAcc.name}`,
          amount,
          fee,
          note: noteVal,
          date: dateVal,
          time: timeVal,
          createdAt: nowTs
        };

        if (existingIdx !== -1) cycle.records[existingIdx] = cycleRec;
        else cycle.records.push(cycleRec);
        reconcileSettledCycleRollover(cycle);
      } else if (existingIdx !== -1 && cycle) {
        // 如果编辑旧记录时改成了纯储蓄间互转，从周期明细中移除
        cycle.records.splice(existingIdx, 1);
      }

      saveStore();
      closeEntryModal();
      renderAll();
      const feeMsg = fee > 0 ? `（含手续费 ¥${fee.toFixed(2)}）` : '';
      if (scope === 'internal') {
        showToast(`已内部调拨 ¥${amount.toFixed(2)}：${fromAcc.name} → ${toAcc.name}${feeMsg}`);
      } else if (scope === 'to_savings') {
        showToast(`已提前存卡 ¥${amount.toFixed(2)} 至「${toAcc.name}」${feeMsg}`);
      } else if (scope === 'from_savings') {
        showToast(`已从「${fromAcc.name}」转入 ¥${amount.toFixed(2)} 到「${toAcc.name}」`);
      } else {
        showToast(`已互转 ¥${amount.toFixed(2)}：${fromAcc.name} → ${toAcc.name}${feeMsg}`);
      }
      return;
    }

    if (!cycle) {
      showToast('请先开启一期生活费');
      return;
    }
    if (!Array.isArray(cycle.records)) cycle.records = [];

    if (oldRec?.linkId) {
      removeLinkedAccountTx(oldRec.linkId);
    }

    // 普通支出或加钱（同步扣减/增加对应消费口袋余额）
    const catInfo = getCategoryInfo(
      ui.entryType,
      ui.selectedCatId,
      oldRec?.categoryId === ui.selectedCatId ? (oldRec.categoryName || '') : ''
    );
    const chosenAcct = getAccountById(ui.selectedEntryAccountId) || getDefaultReceiveAccount();
    const linkId = oldRec?.linkId || ('rec_lnk_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6));

    const normalRec = {
      id: oldRec ? oldRec.id : ('rec_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)),
      linkId,
      accountId: chosenAcct.id,
      type: ui.entryType,
      categoryId: ui.selectedCatId,
      categoryName: catInfo.name,
      amount,
      note: noteVal,
      date: dateVal,
      time: timeVal,
      createdAt: nowTs
    };

    if (!Array.isArray(chosenAcct.tx)) chosenAcct.tx = [];
    chosenAcct.tx.push({
      id: 'atx_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
      linkId,
      linkedCycleId: cycle.id,
      type: ui.entryType === 'expense' ? 'withdraw' : 'deposit',
      title: catInfo.name,
      note: noteVal,
      amount,
      date: dateVal,
      time: timeVal,
      createdAt: nowTs
    });

    if (existingIdx !== -1) {
      cycle.records[existingIdx] = normalRec;
      showToast('已修改，口袋与本期余额已重算');
    } else {
      cycle.records.push(normalRec);
      showToast(`已记账（${chosenAcct.name}）`);
    }

    reconcileSettledCycleRollover(cycle);
    saveStore();
    closeEntryModal();
    renderAll();
  }

  // ==================== 示例数据与导入导出 ====================
  function seedDemoData() {
    const hasExisting = store.cycles.length > 0 || store.accounts.some((a) => (a.tx || []).length > 0 || (a.initialBalance || 0) !== 0);
    if (hasExisting && !confirm('加载示例数据会覆盖你当前所有的生活费账单和账户余额，确定继续吗？')) {
      return;
    }
    const now = new Date();
    const fmtOffset = (offsetDays) => formatTodayStr(new Date(now.getTime() + offsetDays * 86400000));
    const cyc1Id = 'demo_cyc_1';
    const cyc2Id = 'demo_cyc_2';
    const demoSavingsId = 'acc_default_main';
    const demoWechatId = 'acc_default_wechat';
    const demoAlipayId = 'acc_default_alipay';
    const demoBankAId = 'acc_demo_bank_a';

    store.cycles = [
      {
        id: cyc1Id,
        title: '第 1 期生活费',
        initialAmount: 3000,
        receiveAccountId: demoWechatId,
        startDate: fmtOffset(-25),
        status: 'settled',
        settledDate: fmtOffset(-6),
        savedToCardAmount: 680,
        savedToAccountId: demoSavingsId,
        savedToAccountName: '往期生活费专卡',
        records: [
          { id: 'd1', type: 'expense', accountId: demoWechatId, categoryId: 'food', amount: 1120, note: '三餐汇总', date: fmtOffset(-15), time: '12:15', createdAt: 1 },
          { id: 'd2', type: 'expense', accountId: demoAlipayId, categoryId: 'shopping', amount: 560, note: '秋冬外套', date: fmtOffset(-12), time: '16:40', createdAt: 2 },
          { id: 'd3', type: 'expense', accountId: demoWechatId, categoryId: 'daily', amount: 340, note: '超市采购', date: fmtOffset(-10), time: '19:20', createdAt: 3 },
          { id: 'd4', type: 'expense', accountId: demoWechatId, categoryId: 'fun', amount: 300, note: '周末聚餐', date: fmtOffset(-8), time: '20:05', createdAt: 4 }
        ]
      },
      {
        id: cyc2Id,
        title: '第 2 期生活费',
        initialAmount: 3000,
        receiveAccountId: demoWechatId,
        startDate: fmtOffset(-5),
        status: 'active',
        settledDate: null,
        savedToCardAmount: 0,
        records: [
          {
            id: 'd5', linkId: 'demo_tr_ali', isTransfer: true, transferScope: 'internal',
            fromAccountId: demoWechatId, toAccountId: demoAlipayId,
            type: 'transfer_internal', categoryId: 'transfer_internal', categoryName: '微信 → 支付宝',
            amount: 500, fee: 0, note: '网购与水电缴费备用', date: fmtOffset(-3), time: '10:00', createdAt: 5
          },
          {
            id: 'd6', linkId: 'demo_tr_bank', isTransfer: true, transferScope: 'internal',
            fromAccountId: demoWechatId, toAccountId: demoBankAId,
            type: 'transfer_internal', categoryId: 'transfer_internal', categoryName: '微信 → 招商银行A',
            amount: 1000, fee: 0.4, note: '提现到银行卡购物（优惠手续费）', date: fmtOffset(-2), time: '11:20', createdAt: 6
          },
          { id: 'd7', linkId: 'demo_exp_1', accountId: demoWechatId, type: 'expense', categoryId: 'food', categoryName: '餐饮', amount: 35.5, note: '黄焖鸡米饭', date: fmtOffset(-2), time: '12:28', createdAt: 7 },
          { id: 'd8', linkId: 'demo_exp_2', accountId: demoAlipayId, type: 'expense', categoryId: 'daily', categoryName: '日用', amount: 89, note: '纸巾洗衣液', date: fmtOffset(-1), time: '15:10', createdAt: 8 },
          { id: 'd9', linkId: 'demo_exp_3', accountId: demoBankAId, type: 'expense', categoryId: 'shopping', categoryName: '购物', amount: 268, note: '球鞋', date: fmtOffset(-1), time: '18:30', createdAt: 9 },
          { id: 'd10', linkId: 'demo_exp_4', accountId: demoWechatId, type: 'expense', categoryId: 'drink', categoryName: '饮品', amount: 18, note: '美式咖啡', date: fmtOffset(0), time: '09:15', createdAt: 10 },
          { id: 'd11', linkId: 'demo_exp_5', accountId: demoWechatId, type: 'expense', categoryId: 'food', categoryName: '餐饮', amount: 28, note: '牛肉面', date: fmtOffset(0), time: '12:35', createdAt: 11 }
        ]
      }
    ];

    store.accounts = [
      {
        id: demoSavingsId,
        type: 'bank',
        role: 'savings',
        name: '往期生活费专卡',
        note: '尾号 8848',
        initialBalance: 0,
        tx: [
          {
            id: 'demo_ctx_1',
            type: 'rollover',
            cycleId: cyc1Id,
            title: '第 1 期生活费结余归集',
            note: '微信¥520 + 支付宝¥160 (20天)',
            amount: 680,
            date: fmtOffset(-6),
            time: '21:00',
            createdAt: 100
          }
        ]
      },
      {
        id: demoWechatId,
        type: 'wechat',
        role: 'pocket',
        name: '微信',
        note: '生活费发放入口',
        initialBalance: 0,
        tx: [
          { id: 'atx_init_' + cyc2Id, linkId: 'cyc_init_' + cyc2Id, linkedCycleId: cyc2Id, subtype: 'cycle_init', type: 'deposit', title: '第 2 期生活费发放', note: '', amount: 3000, date: fmtOffset(-5), time: '09:00', createdAt: 1 },
          { id: 'demo_wx_1', linkId: 'demo_tr_ali', linkType: 'account_transfer', linkedCycleId: cyc2Id, peerAccountId: demoAlipayId, type: 'withdraw', title: '转出至 支付宝', note: '网购与水电缴费备用', amount: 500, date: fmtOffset(-3), time: '10:00', createdAt: 5 },
          { id: 'demo_wx_2', linkId: 'demo_tr_bank', linkType: 'account_transfer', linkedCycleId: cyc2Id, peerAccountId: demoBankAId, type: 'withdraw', title: '转出至 招商银行A', note: '提现到银行卡购物（优惠手续费）', amount: 1000, date: fmtOffset(-2), time: '11:20', createdAt: 6 },
          { id: 'demo_wx_2f', linkId: 'demo_tr_bank', linkType: 'account_transfer', subtype: 'transfer_fee', linkedCycleId: cyc2Id, peerAccountId: demoBankAId, type: 'withdraw', title: '提现手续费', note: '转至 招商银行A', amount: 0.4, date: fmtOffset(-2), time: '11:20', createdAt: 6.1 },
          { id: 'demo_wx_3', linkId: 'demo_exp_1', linkedCycleId: cyc2Id, type: 'withdraw', title: '餐饮', note: '黄焖鸡米饭', amount: 35.5, date: fmtOffset(-2), time: '12:28', createdAt: 7 },
          { id: 'demo_wx_4', linkId: 'demo_exp_4', linkedCycleId: cyc2Id, type: 'withdraw', title: '饮品', note: '美式咖啡', amount: 18, date: fmtOffset(0), time: '09:15', createdAt: 10 },
          { id: 'demo_wx_5', linkId: 'demo_exp_5', linkedCycleId: cyc2Id, type: 'withdraw', title: '餐饮', note: '牛肉面', amount: 28, date: fmtOffset(0), time: '12:35', createdAt: 11 }
        ]
      },
      {
        id: demoAlipayId,
        type: 'alipay',
        role: 'pocket',
        name: '支付宝',
        note: '',
        initialBalance: 0,
        tx: [
          { id: 'demo_ali_1', linkId: 'demo_tr_ali', linkType: 'account_transfer', linkedCycleId: cyc2Id, peerAccountId: demoWechatId, type: 'deposit', title: '从 微信 转入', note: '网购与水电缴费备用', amount: 500, date: fmtOffset(-3), time: '10:00', createdAt: 5 },
          { id: 'demo_ali_2', linkId: 'demo_exp_2', linkedCycleId: cyc2Id, type: 'withdraw', title: '日用', note: '纸巾洗衣液', amount: 89, date: fmtOffset(-1), time: '15:10', createdAt: 8 }
        ]
      },
      {
        id: demoBankAId,
        type: 'bank',
        role: 'pocket',
        name: '招商银行A',
        note: '网购消费卡',
        initialBalance: 0,
        tx: [
          { id: 'demo_ba_1', linkId: 'demo_tr_bank', linkType: 'account_transfer', linkedCycleId: cyc2Id, peerAccountId: demoWechatId, type: 'deposit', title: '从 微信 转入', note: '提现到银行卡购物（优惠手续费）', amount: 1000, date: fmtOffset(-2), time: '11:20', createdAt: 6 },
          { id: 'demo_ba_2', linkId: 'demo_exp_3', linkedCycleId: cyc2Id, type: 'withdraw', title: '购物', note: '球鞋', amount: 268, date: fmtOffset(-1), time: '18:30', createdAt: 9 }
        ]
      }
    ];
    store.primaryCardId = demoSavingsId;
    store.defaultReceiveAccountId = demoWechatId;
    ui.viewingCycleId = cyc2Id;
    ui.selectedEntryAccountId = demoWechatId;
    ui.expandedLedgerBalIds.clear();
    saveStore();
    renderAll();
    showToast('已生成示例数据（含多口袋调拨与手续费）');
  }

  function downloadBlob(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportCSV() {
    if (store.cycles.length === 0 && store.accounts.every((a) => (a.tx || []).length === 0)) {
      showToast('暂无数据可导出');
      return;
    }
    const lines = ['账本板块,所属期数/账户,时间,类型,分类或标题,变动金额,手续费,变动后余额,备注'];
    for (const c of store.cycles) {
      const balMap = computeRecordsWithRunningBalance(c);
      for (const r of c.records || []) {
        const cat = getCategoryInfo(r.type, r.categoryId, r.categoryName, r);
        const tName = r.type === 'transfer_internal'
          ? '内部调拨'
          : (r.type === 'transfer_to_savings' ? '提前存卡' : (r.isTransfer ? '专卡转入' : (r.type === 'expense' ? '支出' : '中途加钱')));
        const acct = r.accountId ? getAccountById(r.accountId) : null;
        const noteText = [acct ? `[${acct.name}]` : '', r.note || ''].filter(Boolean).join(' ');
        const note = `"${noteText.replace(/[\r\n]+/g, ' ').replace(/"/g, '""')}"`;
        const bal = balMap.get(r.id);
        const fee = Math.max(0, Number(r.fee || 0));
        lines.push(['生活费明细', `"${c.title}"`, formatRecordDateTime(r), tName, `"${cat.name}"`, r.amount.toFixed(2), fee.toFixed(2), Number(bal).toFixed(2), note].join(','));
      }
    }
    for (const acc of store.accounts) {
      const ledger = computeAccountLedger(acc.initialBalance || 0, acc.tx || []);
      const role = acc.id === store.primaryCardId ? '往期生活费专卡' : (isPocketAccount(acc) ? '本期消费口袋' : '独立储蓄账户');
      for (const tx of ledger.chrono) {
        const tName = tx.type === 'rollover' ? '结余归集' : (tx.subtype === 'rollover_out' ? '结算转出' : (tx.subtype === 'transfer_fee' ? '提现手续费' : (tx.linkId ? '联动记录' : (tx.type === 'deposit' ? '存入' : '取出'))));
        const note = `"${(tx.note || '').replace(/[\r\n]+/g, ' ').replace(/"/g, '""')}"`;
        lines.push([role, `"${acc.name}"`, formatRecordDateTime(tx), tName, `"${tx.title}"`, tx.amount.toFixed(2), '0.00', ledger.balMap.get(tx.id).toFixed(2), note].join(','));
      }
    }
    downloadBlob(`生活费与资产账户_${formatTodayStr()}.csv`, '\uFEFF' + lines.join('\r\n'), 'text/csv;charset=utf-8;');
    showToast('已导出 Excel 表格');
  }

  function exportJSON() {
    const payload = {
      app: 'allowance-cycle-ledger',
      exportedAt: new Date().toISOString(),
      migratedUnifiedAccounts: true,
      migratedPocketModel: true,
      primaryCardId: store.primaryCardId,
      defaultReceiveAccountId: store.defaultReceiveAccountId,
      cycles: store.cycles,
      customCategories: store.customCategories,
      hiddenCategories: store.hiddenCategories,
      accounts: store.accounts
    };
    downloadBlob(`生活费记账备份_${formatTodayStr()}.json`, JSON.stringify(payload, null, 2), 'application/json');
    showToast('已导出备份');
  }

  // ==================== 事件绑定 ====================
  function bindEvents() {
    el('prevCycleBtn').addEventListener('click', () => {
      const idx = store.cycles.findIndex((c) => c.id === ui.viewingCycleId);
      if (idx > 0) {
        ui.viewingCycleId = store.cycles[idx - 1].id;
        ui.expandedLedgerBalIds.clear();
        renderAll();
      }
    });

    el('nextCycleBtn').addEventListener('click', () => {
      const idx = store.cycles.findIndex((c) => c.id === ui.viewingCycleId);
      if (idx !== -1 && idx < store.cycles.length - 1) {
        ui.viewingCycleId = store.cycles[idx + 1].id;
        ui.expandedLedgerBalIds.clear();
        renderAll();
      }
    });

    el('openCyclePickerBtn').addEventListener('click', openCyclePicker);
    el('closeCyclePickerBtn').addEventListener('click', closeCyclePicker);
    el('cyclePickerBackdrop').addEventListener('click', closeCyclePicker);
    el('pickerNewCycleBtn').addEventListener('click', () => {
      closeCyclePicker();
      openCycleSetupModal(false);
    });
    el('cyclePickerBody').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-cycle]');
      if (!btn) return;
      ui.viewingCycleId = btn.dataset.pickCycle;
      ui.expandedLedgerBalIds.clear();
      closeCyclePicker();
      renderAll();
    });

    el('backToLatestBtn').addEventListener('click', () => {
      if (store.cycles.length > 0) {
        ui.viewingCycleId = getInitialViewingCycleId();
        ui.expandedLedgerBalIds.clear();
        renderAll();
      }
    });

    el('startFirstCycleBtn').addEventListener('click', () => openCycleSetupModal(false));
    el('newCycleQuickBtn').addEventListener('click', () => openCycleSetupModal(false));
    el('startNewCycleFromSettings').addEventListener('click', () => openCycleSetupModal(false));
    el('editCycleBtn').addEventListener('click', () => openCycleSetupModal(true));
    el('cancelCycleModalBtn').addEventListener('click', () => el('cycleSetupModal').classList.add('hidden'));
    el('saveCycleModalBtn').addEventListener('click', saveCycleSetup);

    el('deleteCycleBtn').addEventListener('click', () => {
      const cur = getViewingCycle();
      if (!cur) return;
      if (!confirm(`确定删除「${cur.title}」及其中所有明细吗？（对应口袋的发放与联动流水也会同步撤回）`)) return;
      removeLinkedAccountTx('cyc_init_' + cur.id);
      if (cur.settleLinkId) removeLinkedAccountTx(cur.settleLinkId);
      for (const r of cur.records || []) {
        if (r.linkId) removeLinkedAccountTx(r.linkId);
      }
      store.cycles = store.cycles.filter((c) => c.id !== cur.id);
      ui.viewingCycleId = getInitialViewingCycleId();
      saveStore();
      el('cycleSetupModal').classList.add('hidden');
      renderAll();
      showToast('已删除');
    });

    el('openSettleModalBtn').addEventListener('click', openSettleModal);
    el('cancelSettleBtn').addEventListener('click', () => el('settleModal').classList.add('hidden'));
    el('autoStartNextCheck').addEventListener('change', (e) => {
      el('nextCycleInlineFields').classList.toggle('hidden', !e.target.checked);
    });
    el('toggleAllSweepBtn').addEventListener('click', () => {
      const allChecked = ui.settleSweepItems.every((it) => it.checked);
      for (const it of ui.settleSweepItems) it.checked = !allChecked;
      renderSettleSweepList();
      syncSettleSweepTotal();
    });
    el('settleSweepList').addEventListener('change', (e) => {
      const chk = e.target.closest('[data-sweep-check]');
      if (!chk) return;
      const idx = Number(chk.dataset.sweepCheck);
      if (ui.settleSweepItems[idx]) {
        ui.settleSweepItems[idx].checked = chk.checked;
        renderSettleSweepList();
        syncSettleSweepTotal();
      }
    });
    el('settleSweepList').addEventListener('input', (e) => {
      const inp = e.target.closest('[data-sweep-amt]');
      if (!inp) return;
      const idx = Number(inp.dataset.sweepAmt);
      if (ui.settleSweepItems[idx]) {
        ui.settleSweepItems[idx].amount = inp.value;
        syncSettleSweepTotal();
      }
    });
    el('confirmSettleBtn').addEventListener('click', confirmSettleCycle);

    // 首页口袋余额胶囊：按当前期实际发放账户快捷发起内部调拨；点「⇄ 调拨」直接打开互转
    el('pocketBalancesStrip').addEventListener('click', (e) => {
      const curCycle = getViewingCycle();
      const pockets = getPocketAccounts();
      const curRecvId = (curCycle?.receiveAccountId && pockets.some((a) => a.id === curCycle.receiveAccountId))
        ? curCycle.receiveAccountId
        : (pockets[0]?.id || null);

      const chip = e.target.closest('[data-quick-pocket]');
      if (chip) {
        const clickedId = chip.dataset.quickPocket;
        if (clickedId === curRecvId) {
          const other = pockets.find((a) => a.id !== curRecvId);
          openEntryModal(null, { entryType: 'transfer', fromAccountId: curRecvId, toAccountId: other?.id || null });
        } else {
          openEntryModal(null, { entryType: 'transfer', fromAccountId: curRecvId, toAccountId: clickedId });
        }
        return;
      }
      if (e.target.closest('[data-quick-transfer]')) {
        const other = pockets.find((a) => a.id !== curRecvId);
        openEntryModal(null, { entryType: 'transfer', fromAccountId: curRecvId, toAccountId: other?.id || null });
      }
    });

    // 点击右侧环形饼图扇区、中心或分类百分比，直接打开方案 A 分类消费明细抽屉
    const handleSpectrumTap = (e) => {
      const hit = e.target.closest('[data-spec-key]');
      if (!hit) return;
      openCategoryDrawer(hit.dataset.specKey, 'expense');
    };
    el('categorySpectrumBar').addEventListener('click', handleSpectrumTap);
    el('categorySpectrumLegend').addEventListener('click', handleSpectrumTap);
    el('spentMetricBtn').addEventListener('click', () => openCategoryDrawer('__all__', 'expense'));
    el('thirdMetricBtn').addEventListener('click', () => openCategoryDrawer('__all__', ui.thirdMetricAction || 'topup'));

    el('closeCatDrawerBtn').addEventListener('click', closeCategoryDrawer);
    el('catDrawerBackdrop').addEventListener('click', closeCategoryDrawer);
    el('catDrawerTabs').addEventListener('click', (e) => {
      const tab = e.target.closest('[data-drawer-tab]');
      if (!tab) return;
      ui.catDrawerKey = tab.dataset.drawerTab;
      ui.catDrawerSubKey = null;
      renderCategoryDrawer();
    });
    el('catDrawerBody').addEventListener('click', (e) => {
      const jump = e.target.closest('[data-drawer-tab]');
      if (jump) {
        ui.catDrawerKey = jump.dataset.drawerTab;
        ui.catDrawerSubKey = jump.dataset.drawerSub || null;
        renderCategoryDrawer();
        return;
      }
      const sub = e.target.closest('[data-drawer-sub]');
      if (sub) {
        const nextSub = sub.dataset.drawerSub || null;
        ui.catDrawerSubKey = ui.catDrawerSubKey === nextSub ? null : nextSub;
        renderCategoryDrawer();
        return;
      }
      const billBtn = e.target.closest('[data-drawer-bill]');
      if (billBtn) {
        const cycle = getViewingCycle();
        const rec = (cycle?.records || []).find((r) => r.id === billBtn.dataset.drawerBill);
        if (rec) {
          closeCategoryDrawer();
          openEntryModal(rec);
        }
      }
    });

    let searchTimer = null;
    el('searchInput').addEventListener('input', (e) => {
      ui.searchQuery = e.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(renderLedger, 70);
    });

    el('ledgerSortBtn').addEventListener('click', () => {
      if (ui.ledgerSort === 'time') ui.ledgerSort = 'amount_desc';
      else if (ui.ledgerSort === 'amount_desc') ui.ledgerSort = 'amount_asc';
      else ui.ledgerSort = 'time';
      renderLedger();
    });

    el('toggleAllBalBtn').addEventListener('click', () => {
      const ids = ui.lastFilteredRecordIds || [];
      if (ids.length === 0) return;
      const allExpanded = ids.every((id) => ui.expandedLedgerBalIds.has(id));
      if (allExpanded) {
        ids.forEach((id) => ui.expandedLedgerBalIds.delete(id));
      } else {
        ids.forEach((id) => ui.expandedLedgerBalIds.add(id));
      }
      renderLedger();
    });

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.target;
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.tab-view').forEach((v) => v.classList.remove('active'));
        el(target).classList.add('active');
        if (target === 'view-stats') renderStats();
      });
    });

    // 记一笔 & 互转
    el('openAddModalBtn').addEventListener('click', () => openEntryModal(null));
    el('closeModalBtn').addEventListener('click', closeEntryModal);
    el('modalBackdrop').addEventListener('click', closeEntryModal);

    el('typeExpenseBtn').addEventListener('click', () => {
      if (!getViewingCycle()) {
        showToast('请先开启一期生活费');
        return;
      }
      ui.entryType = 'expense';
      syncEntryModalUI();
    });
    el('typeTopupBtn').addEventListener('click', () => {
      if (!getViewingCycle()) {
        showToast('请先开启一期生活费');
        return;
      }
      ui.entryType = 'topup';
      syncEntryModalUI();
    });
    el('typeTransferBtn').addEventListener('click', () => {
      ui.entryType = 'transfer';
      syncEntryModalUI();
    });

    el('entryAccountPills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-entry-acct]');
      if (!btn) return;
      ui.selectedEntryAccountId = btn.dataset.entryAcct;
      syncEntryModalUI();
    });

    el('transferFromSelect').addEventListener('change', (e) => {
      ui.transferFromAccountId = e.target.value;
      if (ui.transferToAccountId === ui.transferFromAccountId && store.accounts.length >= 2) {
        const alt = store.accounts.find((a) => a.id !== ui.transferFromAccountId);
        if (alt) ui.transferToAccountId = alt.id;
      }
      syncEntryModalUI();
    });
    el('transferToSelect').addEventListener('change', (e) => {
      ui.transferToAccountId = e.target.value;
      if (ui.transferFromAccountId === ui.transferToAccountId && store.accounts.length >= 2) {
        const alt = store.accounts.find((a) => a.id !== ui.transferToAccountId);
        if (alt) ui.transferFromAccountId = alt.id;
      }
      syncEntryModalUI();
    });
    el('swapTransferPairBtn').addEventListener('click', () => {
      const tmp = ui.transferFromAccountId;
      ui.transferFromAccountId = ui.transferToAccountId;
      ui.transferToAccountId = tmp;
      syncEntryModalUI();
    });
    el('transferFeeInput').addEventListener('input', () => {
      updateAmountDisplay();
    });

    const openAddFromTransfer = () => {
      ui.returnToTransferAfterAccountAdd = true;
      openAccountModal(null, false);
    };
    el('quickAddAcctFromPair').addEventListener('click', openAddFromTransfer);

    el('categoryGrid').addEventListener('click', (e) => {
      const addCustomBtn = e.target.closest('[data-add-custom]');
      if (addCustomBtn) {
        openCustomCatModal(ui.entryType, false);
        return;
      }
      const btn = e.target.closest('.cat-option');
      if (!btn || !btn.dataset.cat) return;
      ui.selectedCatId = btn.dataset.cat;
      syncEntryModalUI();
    });

    // 分类管理弹窗（自由移除/删除/恢复/新增）
    el('manageCategoriesBtn').addEventListener('click', () => openCustomCatModal('expense', true));
    el('catManageExpenseBtn').addEventListener('click', () => {
      ui.catManageType = 'expense';
      syncCustomCatModalUI();
    });
    el('catManageTopupBtn').addEventListener('click', () => {
      ui.catManageType = 'topup';
      syncCustomCatModalUI();
    });
    el('customIconPicker').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-icon-key]');
      if (!btn) return;
      ui.customIconKey = btn.dataset.iconKey;
      syncCustomCatModalUI();
    });
    el('customColorPicker').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-color]');
      if (!btn) return;
      ui.customColor = btn.dataset.color;
      syncCustomCatModalUI();
    });
    el('customCatManageList').addEventListener('click', (e) => {
      const del = e.target.closest('[data-remove-cat]');
      if (!del) return;
      const type = ui.catManageType;
      const catId = del.dataset.removeCat;
      const isBuiltIn = del.dataset.isBuiltin === '1';
      const activeCats = getCategoriesForType(type);
      if (activeCats.length <= 1) {
        showToast('至少保留 1 个分类');
        return;
      }
      const target = activeCats.find((c) => c.id === catId);
      if (isBuiltIn) {
        if (!store.hiddenCategories) store.hiddenCategories = { expense: [], topup: [] };
        if (!Array.isArray(store.hiddenCategories[type])) store.hiddenCategories[type] = [];
        if (!store.hiddenCategories[type].includes(catId)) {
          store.hiddenCategories[type].push(catId);
        }
      } else {
        store.customCategories[type] = (store.customCategories[type] || []).filter((c) => c.id !== catId);
      }
      saveStore();
      syncCustomCatModalUI();
      if (!el('entryModal').classList.contains('hidden')) {
        syncEntryModalUI();
      }
      showToast(isBuiltIn ? `已移除「${target?.name || '分类'}」（可随时恢复）` : `已删除分类「${target?.name || '自定义'}」`);
    });
    el('hiddenCatRestoreList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-restore-cat]');
      if (!btn) return;
      const type = ui.catManageType;
      const catId = btn.dataset.restoreCat;
      const builtInCat = (CATEGORIES[type] || []).find((c) => c.id === catId);
      if (!builtInCat) return;
      if (getCategoriesForType(type).some((c) => c.name === builtInCat.name)) {
        showToast(`当前已有同名分类「${builtInCat.name}」`);
        return;
      }
      store.hiddenCategories[type] = (store.hiddenCategories?.[type] || []).filter((id) => id !== catId);
      saveStore();
      syncCustomCatModalUI();
      if (!el('entryModal').classList.contains('hidden')) {
        syncEntryModalUI();
      }
      showToast(`已恢复分类「${builtInCat.name}」`);
    });
    el('cancelCustomCatBtn').addEventListener('click', () => el('customCatModal').classList.add('hidden'));
    el('saveCustomCatBtn').addEventListener('click', saveCustomCategory);

    el('keypadGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('.key-btn');
      if (!btn) return;
      handleKeypad(btn.dataset.key);
    });

    el('ledgerList').addEventListener('click', (e) => {
      if (e.target.closest('[data-reset-sort]')) {
        ui.ledgerSort = 'time';
        renderLedger();
        return;
      }
      const balBtn = e.target.closest('[data-toggle-bal]');
      if (balBtn) {
        const recId = balBtn.dataset.toggleBal;
        const row = balBtn.closest('.ledger-item');
        const nextOpen = !ui.expandedLedgerBalIds.has(recId);
        if (nextOpen) {
          ui.expandedLedgerBalIds.add(recId);
        } else {
          ui.expandedLedgerBalIds.delete(recId);
        }
        balBtn.classList.toggle('expanded', nextOpen);
        balBtn.setAttribute('aria-expanded', String(nextOpen));
        if (row) {
          const oldTray = row.querySelector('.ledger-all-pockets');
          if (nextOpen) {
            if (!oldTray && ui.lastLedgerSnapshot) {
              const trayHtml = buildLedgerExpandedPocketsHtml(recId, ui.lastLedgerSnapshot);
              if (trayHtml) row.insertAdjacentHTML('beforeend', trayHtml);
            }
          } else if (oldTray) {
            oldTray.remove();
          }
        }
        syncLedgerExpandAllBtn();
        return;
      }
      if (e.target.closest('.ledger-all-pockets')) return;
      const row = e.target.closest('.ledger-item');
      if (!row) return;
      const cycle = getViewingCycle();
      if (!cycle) return;
      const rec = (cycle.records || []).find((r) => r.id === row.dataset.id);
      if (rec) openEntryModal(rec);
    });

    // 退款删除 / 删除联动转账（保证前后余额 100% 重算对齐）
    el('deleteEntryBtn').addEventListener('click', () => {
      const cycle = getViewingCycle();
      if (!cycle || !ui.editingRecordId) return;
      const rec = (cycle.records || []).find((r) => r.id === ui.editingRecordId);
      if (!rec) return;

      if (rec.linkId) {
        const tip = rec.isTransfer
          ? '这是一笔账户互转/调拨记录，删除后双方账户流水（含手续费）与前后余额将同步撤回重算，确定删除吗？'
          : `确定删除这笔 ¥${rec.amount.toFixed(2)} 的记录吗？对应口袋流水与前后余额会自动同步重算。`;
        if (!confirm(tip)) return;
        removeLinkedAccountTx(rec.linkId);
      } else {
        if (!confirm(`确定删除这笔 ¥${rec.amount.toFixed(2)} 的记录吗？删除后前后余额会自动重算对齐。`)) return;
      }

      cycle.records = (cycle.records || []).filter((r) => r.id !== ui.editingRecordId);
      reconcileSettledCycleRollover(cycle);
      saveStore();
      closeEntryModal();
      renderAll();
      showToast('已删除，前后余额已同步重算');
    });

    // 生活费专卡头部操作
    el('openPrimaryPickerBtn').addEventListener('click', openPrimaryPicker);
    el('closePrimaryPickerBtn').addEventListener('click', closePrimaryPicker);
    el('primaryPickerBackdrop').addEventListener('click', closePrimaryPicker);
    el('primaryPickerAddBtn').addEventListener('click', () => {
      closePrimaryPicker();
      openAccountModal(null, true);
    });
    el('primaryPickerBody').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-primary]');
      if (!btn) return;
      const picked = getAccountById(btn.dataset.pickPrimary);
      if (!picked) return;
      if (isPocketAccount(picked) && getPocketAccounts().length <= 1) {
        showToast('请先保留至少 1 个消费口袋，再切换专卡');
        return;
      }
      store.primaryCardId = picked.id;
      picked.role = 'savings';
      getDefaultReceiveAccount();
      saveStore();
      closePrimaryPicker();
      renderAll();
      showToast(`已将「${picked.name}」设为往期生活费专卡`);
    });

    el('toggleMainCardTxBtn').addEventListener('click', () => {
      const primary = getPrimaryAccount();
      if (ui.expandedAccountIds.has(primary.id)) ui.expandedAccountIds.delete(primary.id);
      else ui.expandedAccountIds.add(primary.id);
      renderSavingsCard();
    });

    el('editPrimaryCardBtn').addEventListener('click', () => openAccountModal(getPrimaryAccount()));
    el('cardTransferBtn').addEventListener('click', () => {
      const primaryId = getPrimaryAccount().id;
      const recvId = getDefaultReceiveAccount().id;
      openEntryModal(null, { entryType: 'transfer', fromAccountId: primaryId, toAccountId: recvId });
    });

    // 账户存取款弹窗
    const openCardAdjust = (mode, targetId) => {
      const acc = getAccountById(targetId) || getPrimaryAccount();
      ui.cardAdjustMode = mode;
      ui.cardAdjustTargetId = acc.id;
      el('cardAdjustTitle').textContent = mode === 'deposit' ? `存入 · ${acc.name}` : `取出 · ${acc.name}`;
      el('cardAdjustSubtitle').textContent = `同步「${acc.name}」的实际余额变动`;
      el('cardAdjustAmount').value = '';
      el('cardAdjustDate').value = formatTodayStr();
      el('cardAdjustTime').value = formatTimeStr();
      el('cardAdjustNote').value = '';
      el('cardAdjustModal').classList.remove('hidden');
    };
    el('cardDepositBtn').addEventListener('click', () => openCardAdjust('deposit', getPrimaryAccount().id));
    el('cardWithdrawBtn').addEventListener('click', () => openCardAdjust('withdraw', getPrimaryAccount().id));
    el('cancelCardAdjustBtn').addEventListener('click', () => el('cardAdjustModal').classList.add('hidden'));

    el('saveCardAdjustBtn').addEventListener('click', () => {
      const amt = safeRoundAmount(el('cardAdjustAmount').value || 0);
      if (amt <= 0) {
        showToast('请输入大于 0 的金额');
        return;
      }
      const dateVal = el('cardAdjustDate').value || formatTodayStr();
      const timeVal = el('cardAdjustTime').value || formatTimeStr();
      const note = el('cardAdjustNote').value.trim();
      const acc = getAccountById(ui.cardAdjustTargetId) || getPrimaryAccount();
      if (!Array.isArray(acc.tx)) acc.tx = [];
      acc.tx.push({
        id: makeId('ctx'),
        type: ui.cardAdjustMode,
        cycleId: null,
        title: ui.cardAdjustMode === 'deposit' ? '手动存入' : '动用取出',
        note,
        amount: amt,
        date: dateVal,
        time: timeVal,
        createdAt: Date.now()
      });
      saveStore();
      el('cardAdjustModal').classList.add('hidden');
      renderAll();
      showToast('余额已更新');
    });

    // 添加 / 编辑 账户弹窗
    el('openAddAccountBtn').addEventListener('click', () => {
      ui.returnToTransferAfterAccountAdd = false;
      openAccountModal(null, false);
    });
    el('emptyAddAccountBtn').addEventListener('click', () => {
      ui.returnToTransferAfterAccountAdd = false;
      openAccountModal(null, false);
    });
    el('cancelAccountBtn').addEventListener('click', () => {
      ui.returnToTransferAfterAccountAdd = false;
      el('accountModal').classList.add('hidden');
    });
    el('saveAccountBtn').addEventListener('click', saveAccount);

    el('accountTypePills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-acct-type]');
      if (!btn) return;
      const prevMeta = ACCOUNT_TYPES[ui.selectedAccountType];
      ui.selectedAccountType = btn.dataset.acctType;
      const nextMeta = ACCOUNT_TYPES[ui.selectedAccountType];
      if (!ui.editingAccountId) {
        const curName = el('accountNameInput').value.trim();
        if (!curName || curName === prevMeta?.defaultName) {
          el('accountNameInput').value = nextMeta.defaultName || '';
        }
      }
      syncAccountTypeUI();
    });

    el('accountRolePills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-acct-role]');
      if (!btn) return;
      ui.selectedAccountRole = btn.dataset.acctRole;
      if (ui.selectedAccountRole === 'pocket') {
        el('setAsPrimaryCheck').checked = false;
      }
      syncAccountTypeUI();
    });

    el('setAsPrimaryCheck').addEventListener('change', (e) => {
      if (e.target.checked) {
        ui.selectedAccountRole = 'savings';
        syncAccountTypeUI();
      }
    });

    el('deleteAccountBtn').addEventListener('click', () => {
      if (store.accounts.length <= 1) {
        showToast('至少需保留一个账户，可直接修改其名称和类型');
        return;
      }
      const acc = getAccountById(ui.editingAccountId);
      if (!acc) return;
      if (isPocketAccount(acc) && getPocketAccounts().length <= 1) {
        showToast('至少需保留 1 个本期消费口袋');
        return;
      }
      if (!confirm(`确定删除账户「${acc.name}」及其所有流水吗？`)) return;
      store.accounts = store.accounts.filter((a) => a.id !== acc.id);
      ui.expandedAccountIds.delete(acc.id);
      if (store.primaryCardId === acc.id) {
        const fallbackSavings = getSavingsAccounts()[0] || store.accounts[0];
        store.primaryCardId = fallbackSavings.id;
        fallbackSavings.role = 'savings';
      }
      getDefaultReceiveAccount();
      saveStore();
      el('accountModal').classList.add('hidden');
      renderAll();
      showToast('已删除账户');
    });

    // 删除单条账户流水（含发放校验、结算归集联动、互转与消费双向同步撤回）
    const handleDeleteAccountTx = (accId, txId) => {
      const acc = getAccountById(accId);
      if (!acc) return;
      const tx = (acc.tx || []).find((t) => t.id === txId);
      if (!tx) return;

      if (tx.subtype === 'cycle_init') {
        showToast('这是生活费发放记录，请在首页点「编辑」修改或删除对应期数');
        return;
      }

      if (tx.subtype === 'rollover_out' || (tx.type === 'rollover' && tx.cycleId)) {
        const linkedCycle = store.cycles.find((c) => c.id === tx.cycleId);
        const label = linkedCycle ? `「${linkedCycle.title}」的` : '';
        if (!confirm(`这是${label}结余归集记录，删除后涉及的转出/转入流水会同步撤回并重算余额，确定删除吗？`)) return;
        if (tx.linkId) {
          removeLinkedAccountTx(tx.linkId);
          if (linkedCycle) linkedCycle.savedToCardAmount = 0;
        } else {
          acc.tx = (acc.tx || []).filter((t) => t.id !== txId);
          if (linkedCycle) {
            linkedCycle.savedToCardAmount = Math.max(0, Math.round(((linkedCycle.savedToCardAmount || 0) - tx.amount) * 100) / 100);
          }
        }
      } else if (tx.linkId) {
        const msg = tx.linkType === 'account_transfer'
          ? '这是一笔账户间互转/调拨流水，删除后双方流水（含手续费）及对应明细将同步撤回重算，确定删除吗？'
          : '这是一笔与生活费明细联动的消费/加钱记录，删除后明细和账户余额将同步撤回重算，确定删除吗？';
        if (!confirm(msg)) return;
        const affectedCycle = removeLinkedCycleRecord(tx.linkId);
        removeLinkedAccountTx(tx.linkId);
        if (affectedCycle) reconcileSettledCycleRollover(affectedCycle);
      } else {
        if (!confirm('确定删除这条流水吗？删除后前后余额会自动重算对齐。')) return;
        acc.tx = (acc.tx || []).filter((t) => t.id !== txId);
      }

      saveStore();
      renderAll();
      showToast('已删除，双方余额已重算');
    };

    el('cardHistoryList').addEventListener('click', (e) => {
      const delBtn = e.target.closest('[data-del-acct-tx]');
      if (!delBtn) return;
      const [accId, txId] = delBtn.dataset.delAcctTx.split('|');
      handleDeleteAccountTx(accId, txId);
    });

    const handleAccountListClick = (e) => {
      const adjBtn = e.target.closest('[data-acct-adjust]');
      if (adjBtn) {
        openCardAdjust(adjBtn.dataset.acctAdjust, adjBtn.dataset.acctId);
        return;
      }
      const trBtn = e.target.closest('[data-acct-transfer]');
      if (trBtn) {
        const acctId = trBtn.dataset.acctTransfer;
        openEntryModal(null, { entryType: 'transfer', fromAccountId: acctId });
        return;
      }
      const pocketBtn = e.target.closest('[data-acct-pocket]');
      if (pocketBtn) {
        const acc = getAccountById(pocketBtn.dataset.acctPocket);
        if (acc && acc.id !== store.primaryCardId) {
          acc.role = 'pocket';
          saveStore();
          renderAll();
          showToast(`已将「${acc.name}」转回本期消费口袋`);
        }
        return;
      }
      const priBtn = e.target.closest('[data-acct-primary]');
      if (priBtn) {
        const acc = getAccountById(priBtn.dataset.acctPrimary);
        if (acc) {
          if (isPocketAccount(acc) && getPocketAccounts().length <= 1) {
            showToast('至少需保留 1 个本期消费口袋');
            return;
          }
          store.primaryCardId = acc.id;
          acc.role = 'savings';
          getDefaultReceiveAccount();
          saveStore();
          renderAll();
          showToast(`已将「${acc.name}」设为往期生活费专卡`);
        }
        return;
      }
      const editBtn = e.target.closest('[data-acct-edit]');
      if (editBtn) {
        const acc = getAccountById(editBtn.dataset.acctEdit);
        if (acc) openAccountModal(acc);
        return;
      }
      const toggleBtn = e.target.closest('[data-acct-toggle]');
      if (toggleBtn) {
        const id = toggleBtn.dataset.acctToggle;
        if (ui.expandedAccountIds.has(id)) ui.expandedAccountIds.delete(id);
        else ui.expandedAccountIds.add(id);
        renderSavingsCard();
        return;
      }
      const delTxBtn = e.target.closest('[data-del-acct-tx]');
      if (delTxBtn) {
        const [accId, txId] = delTxBtn.dataset.delAcctTx.split('|');
        handleDeleteAccountTx(accId, txId);
      }
    };
    el('pocketAccountsList').addEventListener('click', handleAccountListClick);
    el('otherSavingsAccountsList').addEventListener('click', handleAccountListClick);

    el('cyclesCompareList').addEventListener('click', (e) => {
      const row = e.target.closest('[data-jump-cycle]');
      if (!row) return;
      ui.viewingCycleId = row.dataset.jumpCycle;
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.target === 'view-ledger'));
      document.querySelectorAll('.tab-view').forEach((v) => v.classList.toggle('active', v.id === 'view-ledger'));
      renderAll();
    });

    el('loadDemoBtn').addEventListener('click', seedDemoData);
    el('seedDemoBtn').addEventListener('click', seedDemoData);
    el('exportCsvBtn').addEventListener('click', exportCSV);
    el('exportJsonBtn').addEventListener('click', exportJSON);

    el('importJsonBtn').addEventListener('click', () => el('importFileInput').click());
    el('importFileInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!Array.isArray(parsed.cycles)) throw new Error('Invalid');
          const restored = normalizeStoreData(parsed);
          store.migratedUnifiedAccounts = true;
          store.migratedPocketModel = true;
          store.cycles = restored.cycles;
          store.cardTx = [];
          store.customCategories = restored.customCategories;
          store.hiddenCategories = restored.hiddenCategories;
          store.accounts = restored.accounts;
          store.primaryCardId = restored.primaryCardId;
          store.defaultReceiveAccountId = restored.defaultReceiveAccountId;
          ui.viewingCycleId = getInitialViewingCycleId();
          ui.selectedEntryAccountId = getDefaultReceiveAccount().id;
          ui.expandedLedgerBalIds.clear();
          saveStore();
          renderAll();
          showToast('已恢复备份');
        } catch {
          showToast('备份文件格式不正确');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    el('checkUpdateBtn')?.addEventListener('click', async () => {
      if (!navigator.onLine) {
        showToast('当前处于离线状态，联网后再检查更新');
        return;
      }
      showToast('正在检查新版本...');
      try {
        const res = await fetch('./sw.js?_chk=' + Date.now(), { cache: 'no-cache' });
        if (!res || !res.ok) throw new Error('network');
        const remoteSwText = await res.text();
        const match = remoteSwText.match(/allowance-ledger-cache-(v\d+)/);
        const remoteVer = match ? match[1] : null;

        if (remoteVer && remoteVer === APP_VERSION) {
          if ('serviceWorker' in navigator) {
            const reg = await navigator.serviceWorker.getRegistration();
            if (!reg) {
              await navigator.serviceWorker.register('./sw.js').catch(() => {});
            } else if (navigator.serviceWorker.controller) {
              navigator.serviceWorker.controller.postMessage({ type: 'REFRESH_CACHE' });
            }
          }
          showToast(`当前已是最新版本（${APP_VERSION}）`);
          return;
        }

        manualUpdatePending = true;
        showToast(remoteVer ? `发现新版本 ${remoteVer}，正在更新...` : '发现新版本，正在更新...');
        if ('serviceWorker' in navigator) {
          const reg = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => null);
          if (reg) {
            await reg.update().catch(() => {});
            await navigator.serviceWorker.register('./sw.js').catch(() => {});
          }
        }
        setTimeout(() => {
          const cleanUrl = new URL(window.location.href);
          cleanUrl.searchParams.set('_t', String(Date.now()));
          window.location.replace(cleanUrl.toString());
        }, 1200);
      } catch {
        showToast('检查更新失败，请确认网络畅通后重试');
      }
    });

    el('clearAllBtn').addEventListener('click', () => {
      if (!confirm('确定清空所有数据（含自定义分类与全部账户）吗？')) return;
      store.cycles = [];
      store.cardTx = [];
      store.customCategories = { expense: [], topup: [] };
      store.hiddenCategories = { expense: [], topup: [] };
      store.accounts = [
        createDefaultAccount([]),
        createDefaultWechatAccount(),
        createDefaultAlipayAccount()
      ];
      store.primaryCardId = 'acc_default_main';
      store.defaultReceiveAccountId = 'acc_default_wechat';
      ui.viewingCycleId = null;
      ui.selectedEntryAccountId = 'acc_default_wechat';
      ui.expandedAccountIds.clear();
      ui.expandedLedgerBalIds.clear();
      saveStore();
      renderAll();
      showToast('已清空');
    });

    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isStandalone = window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
    if (isIOS && !isStandalone && !localStorage.getItem(BANNER_DISMISSED_KEY)) {
      el('iosInstallBanner').classList.remove('hidden');
    }
    el('closeInstallBanner').addEventListener('click', () => {
      el('iosInstallBanner').classList.add('hidden');
      try { localStorage.setItem(BANNER_DISMISSED_KEY, '1'); } catch {}
    });
  }

  // 如果网址带临时刷新参数 _t，自动清理回干净地址，避免被 Safari 记住带参地址导致离线绕过缓存
  try {
    const curUrl = new URL(window.location.href);
    if (curUrl.searchParams.has('_t')) {
      curUrl.searchParams.delete('_t');
      window.history.replaceState(null, '', curUrl.pathname + curUrl.search + curUrl.hash);
    }
  } catch {}

  if ('serviceWorker' in navigator) {
    let swRefreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      // 仅在用户主动点「检查更新」时自动刷新，平时绝不中途打断记账
      if (!manualUpdatePending || swRefreshing) return;
      swRefreshing = true;
      window.location.reload();
    });
    window.addEventListener('load', () => {
      // 新手机首次访问（尚未被 SW 接管）自动安装本地离线缓存；已安装手机平时启动不再主动联网查更新
      if (!navigator.serviceWorker.controller) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }
    });
  }

  bindEvents();
  renderAll();
})();
