// AUTO-GENERATED - do not edit.
/**
 * The base of every item: an `Ability` held in a unit's inventory, backpack, stash or neutral
 * slot ({@link ItemSlot}), or lying on the ground in a `PhysicalItem`. It adds the item's
 * charges, its purchase and sale, and the inventory orders.
 */
declare class Item extends Ability {
	/** The share of its cost an item gives back when sold ({@link SellItem}), the engine's rule. */
	public static readonly SellShare = 0.5
	/**
	 * Game time in seconds (`GameState.RawGameTime`) the item can be used from; 0 when none is set.
	 * While it lies ahead the item is muted ({@link IsMuted}) and its `Cooldown` lasts at least
	 * until then.
	 */
	public readonly EnableTime: number
	/**
	 * How far the item may be shared between players: fully, partly or not. One that may not is
	 * barred to every player but its owner ({@link PlayerOwnerID}) by `Player.CannotUseItem`,
	 * which {@link CanBeUsable} asks.
	 */
	public readonly Shareability: EShareAbility
	/** Whether the item may be dropped, as the server flags it. */
	public readonly IsDroppable: boolean
	/** When the item was assembled from its parts, as the server sends it. */
	public readonly AssembledTime: number
	/**
	 * Whether the server flags the item usable from outside the main inventory: from the backpack,
	 * which {@link CanBeUsable} counts then.
	 */
	public readonly CanBeUsedOutOfInventory: boolean
	/** Charges the item starts with, as the server sends it. */
	public readonly InitialCharges: number
	/** Whether the item can be announced to allies with an alert, as the server flags it. */
	public readonly IsAlertable: boolean
	/** Whether the item is cast as soon as a unit picks it up, as the server flags it. */
	public readonly IsCastedOnPickup: boolean
	/** Whether the item can be combined into another item, as the server flags it. */
	public readonly IsCombinable: boolean
	/**
	 * Whether the item is locked against combining into another; {@link ItemLock} and
	 * {@link ItemUnlock} order the lock on and off.
	 */
	public readonly IsCombineLocked: boolean
	/** Whether the item can be disassembled into its parts ({@link DisassembleItem}). */
	public readonly IsDisassemblable: boolean
	/** Whether the item can be destroyed, as the server flags it. */
	public readonly IsKillable: boolean
	/** Whether the item is permanent rather than a consumable, as the server flags it. */
	public readonly IsPermanent: boolean
	/** Whether the item can be bought, as the server flags it. */
	public readonly IsPurchasable: boolean
	/** Whether the item was bought while its buyer was dead, as the server flags it. */
	public readonly IsPurchasedWhileDead: boolean
	/** Whether the item is a recipe, as the server flags it. */
	public readonly IsRecipe: boolean
	/**
	 * Whether the item needs a charge to be cast: with no {@link CurrentCharges} left,
	 * `CanBeCasted` and `CanBeCastedAt` are false. It also shows its charges
	 * ({@link ShouldDisplayCharges}).
	 */
	public readonly RequiresCharges: boolean
	/** Whether the item can be sold ({@link SellItem}), as the server flags it. */
	public readonly IsSellable: boolean
	/**
	 * Whether more of the item stack in one slot as its charges, as the server flags it. A
	 * stackable item shows its charges ({@link ShouldDisplayCharges}).
	 */
	public readonly IsStackable: boolean
	/**
	 * Player id of the player the item belongs to: whose hero {@link Purchaser} is, and the one
	 * player an item that cannot be shared serves ({@link Shareability}). -1 until the server sends
	 * one.
	 */
	public readonly PlayerOwnerID: number
	/** When the item was bought, as the server sends it. */
	public readonly PurchaseTime: number
	/**
	 * A second charge count beside {@link CurrentCharges}; the ward dispenser keeps its sentry
	 * wards in it.
	 */
	public readonly SecondaryCharges: number
	/** The most of the item one slot stacks, as the server sends it. */
	public readonly StackableMax: number
	/** Whether the item is a neutral drop of the active kind, as the server flags it. */
	public readonly IsNeutralActiveDrop: boolean
	/** Whether the item is a neutral drop of the passive kind, as the server flags it. */
	public readonly IsNeutralPassiveDrop: boolean
	/** Whether the item is marked to be sold, as the server flags it. */
	public readonly MarkForSell: boolean
	/** For a neutral drop, the team it dropped for; `Team.None` until the server sends one. */
	public readonly NeutralDropTeam: Team
	/**
	 * Where the item sits among its owner's items: `DOTA_ITEM_SLOT_1` to `_6` the inventory, `_7`
	 * to `_9` the backpack, `DOTA_STASH_SLOT_*` the stash, then the TP and neutral slots. Set as
	 * the owner's items update, `DOTA_ITEM_SLOT_1` before; an item that leaves them keeps its last.
	 * @readonly
	 */
	public ItemSlot: DOTAScriptInventorySlot
	/**
	 * Game time in seconds (`GameState.RawGameTime`) the SDK last saw the item put on the ground in
	 * a `PhysicalItem`; 0 until it has.
	 */
	public LastDroppedTime: number
	/**
	 * The same as {@link IsNeutralActiveDrop}.
	 * @deprecated Use {@link IsNeutralActiveDrop}.
	 */
	public get IsNeutralDrop(): boolean
	/**
	 * The hero of the player who owns the item ({@link PlayerOwnerID}); `undefined` while the SDK
	 * knows no hero for that player.
	 */
	public get Purchaser(): Nullable<Hero>
	/**
	 * Path of its icon: its data's, else the image under the item icons named after it.
	 * `AltCastState` does not change it.
	 */
	public get TexturePath(): string
	/**
	 * The charge count the game writes on the inventory slot: `CurrentCharges` for every item
	 * but the ward dispenser, which shows the count of the ward it places next.
	 */
	public get DisplayCharges(): number
	public get Cooldown(): number
	/**
	 * Whether it may be used now: off cooldown, its owner not muted and able to pay its cost - in
	 * health for one that pays mana costs with it, Huskar's Blood Magic (`IsManaEnough`).
	 */
	public get IsReady(): boolean
	/**
	 * Whether the item can be used where it sits: usable as an ability is (`Ability.CanBeUsable`),
	 * not muted ({@link IsMuted}), its owner valid, not barred to the player behind its owner
	 * ({@link Shareability}), and in the main inventory, the TP or neutral slot, or the backpack
	 * while the owner can use backpack items (`Unit.CanUseBackpack`) or the item is usable out of
	 * the inventory ({@link CanBeUsedOutOfInventory}). Never from the stash. An
	 * owner with the `lone_druid_bear_necessities` facet has three main slots, the rest backpack.
	 */
	public get CanBeUsable(): boolean
	/**
	 * Whole seconds left of the item's sale window, rounded up: the 10 s from its `CreateTime`. 0
	 * once it is over.
	 */
	public get SaleRemainingTime(): number
	/**
	 * Whether `unit` already holds what eating the item gives, so eating another gives it nothing:
	 * true for a Moon Shard once its buff is on the unit. False for an item no one eats.
	 */
	public IsConsumedBy(_unit: Unit): boolean
	/**
	 * Whether the item waits for its {@link EnableTime}, still ahead, before it can be used. It is
	 * the item's own; a mute on the unit is `Unit.IsMuted`.
	 */
	public get IsMuted(): boolean
	/** Price in gold from the item's data (`ItemCost`); 0 when it names none. */
	public get Cost(): number
	/** The particle the item's data names under `Effect`; empty when it names none. */
	public get EffectName(): string
	/**
	 * Whether the item's data asks for its charges to be shown (`ItemDisplayCharges`); it makes
	 * {@link ShouldDisplayCharges} true.
	 */
	public get IsDisplayingCharges(): boolean
	/**
	 * Whether the item's data sets `ItemHideCharges` other than 0, as Faerie Fire's does; false
	 * for an item without the key.
	 */
	public get IsHidingCharges(): boolean
	/** The model the item lies on the ground as, its data's `Model`; empty when it names none. */
	public get GroundModelName(): string
	/**
	 * Whether the item shows a charge count: it stacks ({@link IsStackable}), needs charges
	 * ({@link RequiresCharges}) or its data asks for them ({@link IsDisplayingCharges}).
	 */
	public get ShouldDisplayCharges(): boolean
	/**
	 * The item's charges as the server sends them; the ward dispenser's are its observer wards. A
	 * value set here holds until the server sends the next.
	 */
	public get CurrentCharges(): number
	public set CurrentCharges(newVal: number)
	/** Whether the item may go to the backpack: its data's `AllowedInBackpack` is 1 or absent. */
	public get CanMoveInBackpack(): boolean
	/** Orders its owner to break the item down into its parts. `undefined` when it has no owner. */
	public DisassembleItem(queue?: boolean): ExecuteOrder | undefined
	/** Orders its owner to move the item to `slot`. `undefined` when it has no owner. */
	public MoveItem(slot: DOTAScriptInventorySlot): ExecuteOrder | undefined
	/**
	 * Orders its owner to drop the item at the fountain (`DOTA_UNIT_ORDER_DROP_ITEM_AT_FOUNTAIN`).
	 * `undefined` when it has no owner.
	 */
	public DropAtFountain(): ExecuteOrder | undefined
	/**
	 * Orders its owner to take the item out of the stash (`DOTA_UNIT_ORDER_EJECT_ITEM_FROM_STASH`).
	 * `undefined` when it has no owner.
	 */
	public EjectFromStash(): ExecuteOrder | undefined
	/** Orders its owner to sell the item. `undefined` when it has no owner. */
	public SellItem(): ExecuteOrder | undefined
	/**
	 * Orders its owner to lock the item against combining ({@link IsCombineLocked}). `undefined`
	 * when it has no owner.
	 */
	public ItemLock(): ExecuteOrder | undefined
	/**
	 * Orders its owner to lift the item's combine lock ({@link IsCombineLocked}). `undefined` when
	 * it has no owner.
	 */
	public ItemUnlock(): ExecuteOrder | undefined
	/**
	 * Whether the item can be cast now as far as it and its owner go: {@link CanBeUsable}, a
	 * charge left when it {@link RequiresCharges}, levelled, its owner not muted nor refused
	 * (`Unit.IsCastRefused`),
	 * `IsManaEnough(bonusMana)` and off cooldown. A stun or hex on the owner is not checked:
	 * `CanBeCastedAt` checks both.
	 */
	public CanBeCasted(bonusMana?: number): boolean
	public CanBeCastedAt(time: number): boolean
}
