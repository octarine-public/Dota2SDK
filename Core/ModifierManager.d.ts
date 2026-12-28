// AUTO-GENERATED - do not edit.
/**
 * A modifier's entry in the game's `ActiveModifiers` string table, decoded: what a `Modifier`
 * reads its values from (`Modifier.kv`), replaced each time the entry changes. A field the entry
 * does not carry reads `undefined` where its getter names no default, and so does a handle of no
 * entity. Some modifiers send a value of their own under a field named for another: Flame Guard
 * sends its shield as `Armor`.
 */
interface IModifier {
	/**
	 * The decoded entry by the game's field names (`stack_count`, `v_start`), which the getters
	 * read. An entry without `creation_time` gets the game time it was decoded at.
	 */
	readonly kv: RecursiveProtobuf
	/**
	 * The modifier's class name, such as `modifier_stunned`, from the `ModifierNames` string
	 * table; the SDK picks the `Modifier` subclass by it. Empty for a modifier with a `LuaName` or
	 * one the table lacks.
	 */
	readonly InternalName: string
	/**
	 * The ability the game's ability data names by the id in `DDModifierID`; `"ability_base"` when
	 * the entry carries no such id or the data has no ability under it.
	 */
	readonly InternalDDAbilityName: string
	/**
	 * Whether the scripts made the entry themselves: the modifier of a passive the game keeps on
	 * the server (a lane creep's `creep_siege`). The game sends no change of such a one.
	 */
	IsFake: boolean
	/**
	 * `DOTA_MODIFIER_ENTRY_TYPE_ACTIVE` while the modifier is on, also when not sent; any other
	 * value takes it off.
	 */
	get EntryType(): Nullable<DOTA_MODIFIER_ENTRY_TYPE>
	/**
	 * Handle of the unit the modifier is on, for `EntityManager.EntityByIndex`; `undefined` for
	 * none.
	 */
	get Parent(): Nullable<number>
	/**
	 * The index the game gives the modifier in its entry. An entry without it, `Parent` or
	 * `SerialNum` makes no `Modifier`.
	 */
	get Index(): Nullable<number>
	/**
	 * Tells modifiers apart across entries: one with a serial the SDK holds updates that
	 * `Modifier`, and another serial in the same slot of the table replaces it.
	 */
	get SerialNum(): Nullable<number>
	/** Index of `InternalName` in the `ModifierNames` string table; 0 when not sent. */
	get ModifierClass(): number
	/**
	 * Level of the ability or item that gave the modifier; the SDK reads the modifier's values at
	 * it while that ability is out of sight.
	 */
	get AbilityLevel(): Nullable<number>
	/**
	 * The flag the modifier sends as `aura_within_range`, which `Modifier.NetworkAuraWithInRange`
	 * holds.
	 */
	get AuraWithInRange(): Nullable<boolean>
	/** How many stacks the modifier has. */
	get StackCount(): Nullable<number>
	/**
	 * Game time in seconds the modifier began at; for an entry that does not carry one, the game
	 * time it was decoded at.
	 */
	get CreationTime(): number
	/**
	 * Seconds the modifier lasts from `CreationTime`; -1 when not sent. The SDK reads 0 or less as
	 * no end.
	 */
	get Duration(): number
	/** Handle of the unit that put the modifier on; `undefined` for none. */
	get Caster(): Nullable<number>
	/** Handle of the ability or item the modifier comes from; `undefined` for none. */
	get Ability(): Nullable<number>
	/** The number the modifier sends as `armor`, which `Modifier.NetworkArmor` holds. */
	get Armor(): Nullable<number>
	/**
	 * The number the modifier sends as `fade_time`: how it fades its unit into invisibility, or for
	 * some modifiers a value of their own (`Modifier.FadesParent`).
	 */
	get FadeTime(): Nullable<number>
	/** The flag the modifier sends as `subtle`, which `Modifier.NetworkSubtle` holds. */
	get Subtle(): Nullable<boolean>
	/**
	 * The number the modifier sends as `channel_time`, which `Modifier.NetworkChannelTime`
	 * holds.
	 */
	get ChannelTime(): Nullable<number>
	/** The vector the modifier sends as `v_start`; `undefined` when not sent. */
	get vStart(): Nullable<Vector4>
	/** The vector the modifier sends as `v_end`; `undefined` when not sent. */
	get vEnd(): Nullable<Vector4>
	/** The text the modifier sends as `portal_loop_appear`. */
	get PortalLoopAppear(): Nullable<string>
	/** The text the modifier sends as `portal_loop_disappear`. */
	get PortalLoopDisappear(): Nullable<string>
	/** The text the modifier sends as `hero_loop_appear`. */
	get HeroLoopAppear(): Nullable<string>
	/** The text the modifier sends as `hero_loop_disappear`. */
	get HeroLoopDisappear(): Nullable<string>
	/**
	 * The number the modifier sends as `movement_speed`, which `Modifier.NetworkMovementSpeed`
	 * holds.
	 */
	get MovementSpeed(): Nullable<number>
	/** Whether the game flags the modifier as an aura (`aura`); `Modifier.IsAura` holds it. */
	get IsAura(): Nullable<boolean>
	/** The number the modifier sends as `activity`, which `Modifier.NetworkActivity` holds. */
	get Activity(): Nullable<number>
	/** The number the modifier sends as `damage`, which `Modifier.NetworkDamage` holds. */
	get Damage(): Nullable<number>
	/** The number the modifier sends as `range`. */
	get Range(): Nullable<number>
	/**
	 * The number the modifier sends as `dd_modifier_index`, which the SDK looks up as an ability id
	 * for `InternalDDAbilityName`.
	 */
	get DDModifierID(): Nullable<number>
	/** The number the modifier sends as `dd_ability_id`; -1 when not sent. */
	get DDAbilityID(): Nullable<number>
	/** Always `undefined`: the entry the SDK decodes has no `illusion_level` field. */
	get IllusionLevel(): Nullable<number>
	/** The flag the modifier sends as `active`, which `Modifier.NetworkIsActive` holds. */
	get IsActive(): Nullable<boolean>
	/** The text the modifier sends as `player_ids`. */
	get PlayerIDs(): Nullable<string>
	/**
	 * The text the modifier sends as `lua_name`; while it is not empty, `InternalName` is empty.
	 */
	get LuaName(): Nullable<string>
	/**
	 * The number the modifier sends as `attack_speed`, which `Modifier.NetworkAttackSpeed`
	 * holds.
	 */
	get AttackSpeed(): Nullable<number>
	/** Handle of the unit whose aura put the modifier on; `undefined` for none. */
	get AuraOwner(): Nullable<number>
	/** The number the modifier sends as `bonus_all_stats`. */
	get BonusAllStats(): Nullable<number>
	/** The number the modifier sends as `bonus_health`. */
	get BonusHealth(): Nullable<number>
	/** The number the modifier sends as `bonus_mana`. */
	get BonusMana(): Nullable<number>
	/**
	 * Handle of the unit the modifier sends as its `custom_entity`, which `Modifier.CustomEntity`
	 * resolves; `undefined` for none.
	 */
	get CustomEntity(): Nullable<number>
	/** The text the modifier sends as `illusion_label`. */
	get IllusionLabel(): Nullable<string>
	/** The number the modifier sends as `move_slow`. */
	get MoveSlow(): Nullable<number>
	/**
	 * Whether the modifier comes with Aghanim's Shard; without it the SDK leaves the Shard out of
	 * the modifier's ability values.
	 */
	get HasShard(): Nullable<boolean>
	/**
	 * Whether the modifier comes with Aghanim's Scepter; without it the SDK leaves the Scepter out
	 * of the modifier's ability values.
	 */
	get HasScepter(): Nullable<boolean>
	/**
	 * Percent of its full strength the modifier was applied at - the Item Potency of the attack
	 * that laid it, 20 for an illusion's; 100 when not sent.
	 */
	get Effectiveness(): number
	/**
	 * The numbers the modifier sends of its own, whose meaning its class knows: how many times over
	 * a Dark Carnival blessing gives its bonus. `undefined` when the entry holds none.
	 */
	get CustomFloatValues(): Nullable<readonly number[]>
	/**
	 * Field `name` of the entry by the game's name for it (`stack_count`), cast to `T` unchecked;
	 * `undefined` when the entry holds no value for it, or holds 16777215, the handle of no entity.
	 */
	GetProperty<T>(name: string): Nullable<T>
	/**
	 * Field `name` of the entry as a `Vector4` of its `x`, `y`, `z` and `w`; `undefined` when not
	 * sent.
	 */
	GetVector(name: string): Nullable<Vector4>
	/**
	 * Has the SDK call `modifier.PostDataUpdate()` on every `PostDataUpdate` event while the
	 * modifier is valid; adding it twice keeps one entry. A `Modifier` class that needs the calls
	 * does this as the modifier comes on.
	 */
	AddInternalModifier(modifier: Modifier): void
	/** Stops the calls `AddInternalModifier` started for `modifier`. */
	RemoveInternalModifier(modifier: Modifier): void
}
