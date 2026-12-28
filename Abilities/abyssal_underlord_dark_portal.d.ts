// AUTO-GENERATED - do not edit.
/**
 * Fiend's Gate: a pair of portals, one by Underlord and one where it is cast, at least
 * `MinimumDistance` off him; he warps from one to the other (`abyssal_underlord_portal_warp` on the
 * portal). It reaches over the whole map, onto any ground a portal can stand on: a cast at trees is
 * refused. The far portal stands 100-200 off the point cast at, where the game finds room for it.
 * With Aghanim's Scepter a Pit of Malice opens at each portal as they rise (`SpawnsPit`), the far
 * one rooting at once too.
 */
declare class abyssal_underlord_dark_portal extends Ability {
	/** Cast the way its caster stands: it turns to nothing (`Ability.RequiresFacing`). */
	public get RequiresFacing(): boolean
	/**
	 * Magical: the fire of its talent, the only damage it deals, takes the target's magic
	 * resistance; the data gives it no type.
	 */
	public DamageTypeOf(): DAMAGE_TYPES
	/**
	 * With its talent the portals burn the enemies within `radius` of them while they stand
	 * (`duration`): `dps` each second, the first as they open, and on for a twentieth of a second
	 * after a unit walks out, as long as its debuff lingers. Neither the second nor the twentieth
	 * is in the data. None without the talent.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** None: the fire of its talent burns whoever stands by a portal again at once. */
	public DispellableOf(): SPELL_DISPELLABLE_TYPES
	public get CastRange(): number
	/** How far off Underlord the gate is cast at least. */
	public get MinimumDistance(): number
	/** Whether a Pit of Malice opens at each portal as the gate rises - Aghanim's Scepter. */
	public get SpawnsPit(): boolean
	/**
	 * The owner's portal standing nearest `position`; none while no gate of his stands.
	 * @example
	 * const near = gate.PortalNear(hero.Position), far = gate.PortalNear(enemy.Position)
	 */
	public PortalNear(position: Vector3): Nullable<UnderlordPortal>
}
