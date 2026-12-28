// AUTO-GENERATED - do not edit.
/**
 * A projectile in flight, as the game's projectile messages announce it: a `LinearProjectile`
 * flies a straight line, a `TrackingProjectile` homes on a target. `ProjectileManager` lists the
 * ones in flight.
 */
declare class Projectile {
	/**
	 * The game's handle of the projectile: its key in
	 * `ProjectileManager.AllLinearProjectilesMap` or `AllTrackingProjectilesMap`.
	 */
	public readonly ID: number
	/**
	 * Path of the particle it flies as, a cosmetic one where the thrower has it equipped;
	 * empty when the game sends no particle hash or one that names no known path.
	 */
	public ParticlePath: string
	/**
	 * Hash of the particle the game sends for it, which `ParticlePath` is resolved from; `0n`
	 * when the game sends none.
	 */
	public ParticleSystemHandle: bigint
	/**
	 * The unit that threw it. A `FakeUnit` stands in while the client has no entity for it and
	 * gives way to the `Unit` once that is created. `undefined` when the game names no
	 * unit, once the source is destroyed, and for a tracking projectile announced by its
	 * launch point.
	 */
	public Source: Nullable<Unit | FakeUnit>
	/** The color the projectile's message carries (`colorgemcolor`). */
	public readonly ColorGemColor: Color
	/**
	 * Units a second it flies at. A linear projectile's is the length of `Velocity`, rounded. A
	 * tracking one's is the speed the game sends, and on each data update while its source and
	 * target are both units it becomes `OriginalSpeed` times `Unit.ProjectileSpeedFactor` at
	 * `Position`.
	 */
	public Speed: number
	/**
	 * False once the projectile is dropped from `ProjectileManager`, as
	 * `TrackingProjectileDestroyed` or `LinearProjectileDestroyed` fires, and when the game ends.
	 */
	public IsValid: boolean
	/**
	 * `ParticlePath` with a cosmetic particle mapped back to the default one it replaces: the path
	 * `@ProjectileParticle` classes are matched against.
	 */
	public ParticlePathNoEcon: string
	/** Entity index of the ability that threw it, `undefined` while that is not known. */
	public AbilityIndex: Nullable<number>
	/**
	 * `Speed` as the projectile was announced, in units a second. A tracking projectile's `Speed`
	 * is scaled from it on each data update while its source and target are both units.
	 */
	public readonly OriginalSpeed: number
	/** Game time in seconds (`GameState.RawGameTime`) at which the SDK learned of it. */
	public readonly CreateTime: number
	/**
	 * Where to draw a linear projectile this frame: `Position` carried on toward `TargetLoc` at
	 * `Speed` for the time since the last data update, at most one tick's flight and never past
	 * `TargetLoc`. A tracking projectile's is not carried on: it stays at the launch point, and is
	 * invalid when the source was not known at launch.
	 */
	public readonly VisualPosition: Vector3
	/**
	 * The ability classes whose projectile flies as the particle at `path`, as their
	 * `@ProjectileParticle` declares; none when no class does.
	 *
	 * @example
	 * TrackingProjectile.AbilitiesFlyingAs(projectile.ParticlePathNoEcon)
	 */
	public static AbilitiesFlyingAs(path: string): Nullable<readonly Constructor<IThreatAbility>[]>
	/** Recomputes `ParticlePathNoEcon` from `ParticlePath`. */
	public UpdateParticlePathNoEcon(): void
}
/**
 * A projectile flying from `Origin` (`ProjectileManager.AllLinearProjectiles`): a straight line,
 * but for one the game accelerates (`Accelerates`). The SDK drops it when the game destroys it, or
 * once `Position` is within the last data update's step of `TargetLoc` over the ground.
 */
declare class LinearProjectile extends Projectile {
	/** The speed cap the game sends with the projectile; the SDK moves it at `Velocity`. */
	public readonly MaxSpeed: number
	/** The fog-of-war radius the game sends with the projectile. */
	public readonly FowRadius: number
	/** Whether the game marks the projectile's fog-of-war reveal as sticky. */
	public readonly StickyFowReveal: boolean
	/** How far it flies from `Origin`. */
	public readonly Distance: number
	/** Where it set off, as the game sends it. */
	public readonly Origin: Vector3
	/**
	 * Its velocity over the ground in units a second, kept up as it `Accelerates`; `Speed` is its
	 * length, rounded.
	 */
	public readonly Velocity: Vector2
	/** The acceleration it flies under, in units a second for each second; zero for most. */
	public readonly Acceleration: Vector2
	/**
	 * Where the SDK has it now: moved on from `Origin` at each data update by `Velocity` for the
	 * real time since the one before, at the height of the ground beneath.
	 */
	public readonly Position: Vector3
	/** The direction of `Velocity`, a unit vector over the ground. */
	public readonly Forward: Vector3
	/**
	 * Where its flight ends: `Distance` from `Origin` along `Forward`; for one that `Accelerates`,
	 * what it has left to fly along `Forward` from `Position`, a second's way when it has no length.
	 */
	public readonly TargetLoc: Vector3
	/** Whether its speed or its course changes as it flies (`Acceleration`). */
	public get Accelerates(): boolean
	/**
	 * The ability that threw it: the source's learned ability of a class flying as
	 * `ParticlePathNoEcon` (`@ProjectileParticle`); when the source has several such abilities, the
	 * one whose `Speed` equals the projectile's. Looked for once at launch; `undefined` when the
	 * source was no `Unit` then, when none matches, and once the ability is destroyed.
	 */
	public get Ability(): Nullable<Ability>
	/**
	 * `CreateTime` plus the seconds `start` to `end` takes at `Speed`, less the game time now: by
	 * default what is left of the flight to `TargetLoc`. Negative once that moment has passed.
	 */
	public GetRemainingTime(start?: Vector3, end?: Vector3): number
}
/**
 * A projectile homing on `Target` (`ProjectileManager.AllTrackingProjectiles`). The SDK steps
 * `Position` toward `TargetLoc` at `Speed`, a step a tick, and drops the projectile once it is
 * within the target's collision size of `TargetLoc` over the ground, when the game destroys it,
 * or when it can no longer be followed.
 */
declare class TrackingProjectile extends Projectile {
	/**
	 * The unit it homes on. A `FakeUnit` stands in while the client has no entity for it and
	 * gives way to the `Unit` once that is created; `undefined` when the game names none and
	 * once the target is destroyed.
	 */
	public Target: Nullable<Unit | FakeUnit>
	/**
	 * The source's attachment it was launched from, such as `attach_attack1`; empty when the
	 * game names none and for a projectile announced by its launch point.
	 */
	public readonly SourceAttachment: string
	/** The maximum impact time the game sends with the projectile; `undefined` for none. */
	public readonly MaxImpactTime: Nullable<number>
	/** The game tick it was launched on; `Position` is stepped from this tick on. */
	public LaunchTick: number
	/**
	 * Where it flies to: the point the game sends. While it is not dodged and its target is a
	 * `Unit`, the target's `attach_hitloc` attachment instead, refreshed on each data update
	 * and predicted while the target is out of sight.
	 */
	public readonly TargetLoc: Vector3
	/**
	 * The original move speed the game sends with the projectile. `Speed` is scaled from
	 * `OriginalSpeed`, not from this.
	 */
	public readonly OriginalMoveSpeed: number
	/** Handle of a projectile the game names as this one's target; `undefined` for none. */
	public readonly TargetProjectileHandle?: number | undefined
	/**
	 * Where the game has the projectile: where it set off until it is first carried on, a step
	 * toward its target for each tick from its launch tick on.
	 */
	public readonly Position: Vector3
	/**
	 * Whether its target dodged it (`TrackingProjectilesDodged`): `TargetLoc` stops following the
	 * target from then on.
	 */
	public IsDodged: boolean
	/**
	 * Whether the game launched it from a point with no unit throwing it, as Hairball's goo
	 * flies from where it bursts and Paralyzing Cask bounces off a unit. It is no cast at its
	 * target: no spell block takes it. One the game names no source of but that set off where the
	 * owner of its ability stands is his throw - Paralyzing Cask's first.
	 */
	public FromPoint: boolean
	/**
	 * The ability that threw it, as the game names it. Failing that, the first read with
	 * `Position` known looks once for a learned ability of a class flying as `ParticlePathNoEcon`
	 * (`@ProjectileParticle`), its owner hostile to `Target` and nearest `Position`. `undefined`
	 * when neither gives one, and once that ability is destroyed.
	 */
	public get Ability(): Nullable<Ability>
	/** Whether the game lets it be dodged: only such a projectile turns `IsDodged`. */
	public get IsDodgeable(): boolean
	/** Whether the game flags it as an attack. A dodge limited to attacks marks only these. */
	public get IsAttack(): boolean
	/**
	 * Whether it flies for show and does nothing to what it hits: a spell's thrown by an illusion, like
	 * the lances Phantom Lancer's illusions throw beside his Spirit Lance, unless those of its ability
	 * hurt (`Ability.IllusionsThrow`), and one whose ability has struck as it was cast
	 * (`Ability.ThrowsForShow`).
	 */
	public get IsForShow(): boolean
	/** The expire time the game sends with the projectile; the SDK does not act on it. */
	public get ExpireTime(): number
	/**
	 * Game time it reaches `target`, thrown by `source`: the game carries it on from `Position` a
	 * step each tick after the one whose step it has taken, homing on where the target walks to
	 * (`Unit.ProjectileArrivalTime`) - until the game time `stands`, where it stands from then on:
	 * dodged there (`Ability.Disjoints`), it flies on to that spot, as one dodged already
	 * (`IsDodged`) does to `TargetLoc`. A shot launched from the same spot now lands a tick sooner:
	 * its launch tick takes a step too.
	 * @example
	 * const lands = projectile.LandsAt(source, target)
	 */
	public LandsAt(source: Unit, target: Unit, stands?: number): number
	/**
	 * Game time it reaches `target` carried along `motion`, by the game time `until` (`Infinity`
	 * past it): homing on it all the way, it meets a dash toward it early and follows one away
	 * past its end.
	 * @example
	 * const meets = projectile.CatchesAt(hero, dash, now + 3) <= dash.EndTime
	 */
	public CatchesAt(target: Unit, motion: Motion, until: number): number
}
