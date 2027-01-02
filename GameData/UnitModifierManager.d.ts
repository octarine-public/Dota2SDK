// AUTO-GENERATED - do not edit.
/**
 * What the modifiers on one unit add up to (`Unit.ModifierManager`): the values of the properties
 * they give (`EModifierfunction`) combined into the unit's speeds, armor, resistances,
 * amplifications and damage as the game combines them; the `Unit` getters read through it. A
 * debuff-immune unit's debuffs count only as far as the game lets them
 * (`IModifierParams.ImmuneFilter`).
 */
interface UnitModifierManager {
	/** The unit whose modifiers these are. */
	readonly Owner: Unit
	/**
	 * Whether the unit's shields take nothing off a blow read now (`GetDamageBlock` past its
	 * resistances): set by `Unit.GetSwingDamage` for a reckoning that spends them blow by blow
	 * itself (`ShieldLedger`), none otherwise.
	 */
	Unshielded: boolean
	/**
	 * The unit's hits on the target landing before the attack its procs are read for
	 * (`IModifierParams.HitsAhead`), while one is (`Unit.GetSwingDamage`); 0 otherwise.
	 */
	get HitsAhead(): number
	/** Whether the attack its procs are read for has not begun (`IModifierParams.Ahead`), alike. */
	get SwingAhead(): boolean
	/**
	 * Game time the attack its procs are read for starts, alike: an ability riding it may be off
	 * cooldown by then (`Modifier.ProcsOn`). 0 with no attack read, or an unknown start.
	 */
	get SwingStart(): number
	/** The roll the attack is read at, alike, for a proc that rolls damage of its own. */
	get SwingRoll(): ATTACK_DAMAGE_STRENGTH
	/**
	 * The modifiers on the unit with a duration of their own (`Modifier.Duration` above 0), and so
	 * an end (`Modifier.DieTime`), kept up to date as they come, change and go.
	 * @example
	 * let soonest = Infinity
	 * for (const buff of enemy.ModifierManager.Timed) {
	 * 	soonest = Math.min(soonest, buff.DieTime)
	 * }
	 */
	get Timed(): readonly Modifier[]
	/**
	 * Whether the unit's attacks differ one from the next by a modifier on it (`Modifier.CountsHits`),
	 * kept up to date as they come and go.
	 */
	get CountsHits(): boolean
	/**
	 * Attacks the unit makes a second: `Unit.AttackSpeed` / 100 / `Unit.BaseAttackTime`, or 1 over
	 * the lowest fixed attack rate a modifier sets (`FIXED_ATTACK_RATE`); 0 for a unit without an
	 * attack time, which never attacks.
	 */
	get AttacksPerSecond(): number
	/**
	 * Armor the unit's agility gives: `Unit.TotalAgility` times the game mode's armor per point,
	 * times 1 plus the `BASE_ARMOR_PER_AGI_BONUS_PERCENTAGE` percents added up over 100.
	 */
	get ArmorPerAgility(): number
	/**
	 * Magic resistance the unit's intellect gives, percent: `Unit.TotalIntellect` times the game
	 * mode's resistance per point, times 1 plus the `BASE_MRES_PER_INT_BONUS_PERCENTAGE` percents
	 * added up over 100.
	 */
	get MagicResistPerIntellect(): number
	/**
	 * The unit's slow resistance, a share: the highest unique one (`SLOW_RESISTANCE_UNIQUE`) and
	 * each that stacks (`SLOW_RESISTANCE_STACKING`), every one resisting its share of what the
	 * others leave.
	 */
	get SlowResistance(): number
	/**
	 * A speed `GetMoveSpeed` cannot exceed, told without summing the unit's modifiers: while no
	 * modifier on it lifts or moves the limit or sets its speed outright
	 * (`moveSpeedLifts`), the limit (`MoveSpeedData.Max`, raised by what adds to it) or the floor its
	 * slow resistance raises `MoveSpeedData.Min` to, whichever is higher; Infinity while one does.
	 * One lookup a property: a far unit is told out of reach before its speed is read.
	 */
	get MoveSpeedCeiling(): number
	/**
	 * Whether a shield on the unit can take something off a blow past its resistances
	 * (`GetDamageBlock`); without one a blow reads the same with its shields left out (`Unshielded`).
	 */
	get HasShields(): boolean
	/** The unit's status resistance, a share, with no caster named (`GetStatusResistance`). */
	get StatusResistance(): number
	/**
	 * The share of attacks on the unit it evades: each evasion (`EVASION_CONSTANT`) leaves its share
	 * of the rest, one after another.
	 */
	get Evasion(): number
	/**
	 * The unit's status resistance, a share, against a debuff of `caster`: the highest
	 * (`STATUS_RESISTANCE`) and each that stacks (`STATUS_RESISTANCE_STACKING`) leave their share
	 * one after another, no more than the game's bound (`StatusResistanceData.Max`). Some count only
	 * against some casters (Ichor of Nyctasha: Bane's).
	 */
	GetStatusResistance(caster?: Unit): number
	/**
	 * The share of a debuff of `caster` the unit's status resistance leaves, unbounded: the highest
	 * (`STATUS_RESISTANCE`) and each that stacks (`STATUS_RESISTANCE_STACKING`) one after another.
	 * The game bounds what it makes of it at 99% resisted (`GetStatusResistance`,
	 * `Unit.GetDebuffDurationFactor`).
	 */
	GetStatusResistanceShare(caster?: Unit): number
	/**
	 * How much longer the unit's debuffs hold `target`, a factor: one minus each of its status
	 * resistance as a caster (`STATUS_RESISTANCE_CASTER`, the debuff amplification negated).
	 */
	GetDebuffAmplification(target?: Unit): number
	/**
	 * What the unit's modifiers add to the Item Potency of its attacks, in percent
	 * (`ATTACK_POTENCY`): to every attack, and with `target` to those on it alone as well
	 * (Backstab's from behind).
	 */
	GetAttackPotency(target?: Unit): number
	/** The unit's spell amplification, percent, with no target named (`GetSpellAmplification`). */
	get SpellAmplification(): number
	/**
	 * The unit's spell amplification on `target`, percent: what adds up, the highest unique one
	 * (Kaya and its kin) and the highest of the second unique kind (Divine Rapier). Some count
	 * only against some targets (Partisan's Brand: units a player controls); without `target`,
	 * none of those. Some count for abilities alone, not for an item's damage (`fromItem`).
	 */
	GetSpellAmplification(target?: Unit, fromItem?: boolean): number
	/**
	 * How much more spell damage the unit takes, percent: the sum of
	 * `SPELL_AMPLIFY_PERCENTAGE_TARGET` on it. `Unit.EffSpellAmpTarget` is 1 plus it over 100.
	 */
	get SpellAmplificationTarget(): number
	/** Whether a modifier on the unit keeps its attacks from critting (`SUPPRESS_CRIT`). */
	get IsSuppressCrit(): boolean
	/**
	 * Whether a modifier on the unit avoids damage outright (`AVOID_DAMAGE`): Borrowed Time,
	 * Refraction. `Unit.GetAttackDamage` gives 0 on such a target.
	 */
	get IsAvoidTotalDamage(): boolean
	/**
	 * Whether a modifier on the unit gives it Linken's protection (`LINKEN_PROTECTION`): Linken's
	 * Sphere, Mirror Shield, Roshan's spell block.
	 */
	get IsLinkensProtected(): boolean
	/**
	 * Game time the unit's healing stays off till as its modifiers stand (`DISABLE_HEALING` at 1:
	 * Ice Blast's frostbite, Doom): the latest end of those that turn it off - `Infinity` for an
	 * aura's and for one without a duration; -Infinity while it heals.
	 */
	get HealingDisabledUntil(): number
	/**
	 * Whether a modifier on the unit turns its mana costs into health costs
	 * (`CONVERT_MANA_COST_TO_HEALTH_COST`): Huskar's Blood Magic, the Dark Carnival's Nothl Spear.
	 */
	get IsConvertManaCostToHPCost(): boolean
	/**
	 * What a mana cost is multiplied by as the unit pays it in health
	 * (`CONVERT_MANA_COST_TO_HEALTH_COST`), before its magic resistance: 1 for Blood Magic, 1.5
	 * for the Nothl Spear; 0 for a unit that pays in mana.
	 */
	get ManaCostToHPFactor(): number
	/**
	 * Whether the unit's attacks on `target` deal magical damage instead of physical
	 * (`PROCATTACK_CONVERT_PHYSICAL_TO_MAGICAL`): Muerta's Pierce the Veil.
	 */
	GetAttackDamageConvertPhysicalToMagical(target: Unit): boolean
	/**
	 * The unit's base armor from `baseArmor` with agility's, as the game reckons it: each times the
	 * lowest base percentage (`PHYSICAL_ARMOR_BASE_PERCENTAGE`) and the total percentage
	 * (`PHYSICAL_ARMOR_TOTAL_PERCENTAGE`) - the base only when above none; none while armor is
	 * ignored (`IGNORE_PHYSICAL_ARMOR`).
	 */
	GetBaseBonusPhysicalArmor(baseArmor: number): number
	/**
	 * The unit's base turn rate from `baseTurnRate`: the highest override above 0
	 * (`TURN_RATE_OVERRIDE`), else `baseTurnRate`.
	 */
	GetBaseTurnRate(baseTurnRate: number): number
	/**
	 * The unit's base attack time from `baseAttackTime`, as the game reckons it: less the adjustment
	 * (`BASE_ATTACK_TIME_CONSTANT_ADJUST`), times the percentages (`BASE_ATTACK_TIME_PERCENTAGE`); a
	 * constant one (`BASE_ATTACK_TIME_CONSTANT`) stands for `baseAttackTime` - the adjustment and the
	 * constant those of the highest-ranked modifiers (`Modifier.Priority`).
	 */
	GetBaseAttackTime(baseAttackTime: number): number
	/**
	 * The unit's base attack speed, `baseAttackSpeed` itself: what overrides it
	 * (`ATTACKSPEED_BASE_OVERRIDE`) is the whole speed, in `GetAttackSpeed`.
	 */
	GetBaseAttackSpeed(baseAttackSpeed: number): number
	/** The unit's base attack range from `baseAttackRange`: the lowest override above none, else it. */
	GetBaseAttackRange(baseAttackRange: number): number
	/** The unit's base move speed from `baseMoveSpeed`: the lowest override above none, else it. */
	GetBaseMoveSpeed(baseMoveSpeed: number): number
	/**
	 * The unit's primary attribute from `basePrimary`: strength, agility, intellect or universal
	 * where a modifier makes it so (`BECOME_STRENGTH`, `BECOME_AGILITY`, `BECOME_INTELLIGENCE`,
	 * `BECOME_UNIVERSAL`, the first of them in that order), else `basePrimary`.
	 */
	GetBaseAttributePrimary(basePrimary: Attributes): Attributes
	/**
	 * The unit's base magic resistance, percent: `baseResist` plus intellect's
	 * (`MagicResistPerIntellect`), less the percent of it the base reductions take together
	 * (`MAGICAL_RESISTANCE_BASE_REDUCTION`), which take 100 at most.
	 */
	GetBaseMagicResistance(baseResist: number): number
	/**
	 * The unit's attack point, seconds at 100 attack speed, from `baseAnimationPoint`: a constant
	 * one above 0 (`ATTACK_POINT_CONSTANT`) where a modifier gives it; else `baseAnimationPoint`
	 * plus `AttackSpeedData.SpecialAttackDelay`, less the percent `ATTACK_ANIM_TIME_PERCENTAGE`
	 * takes. Both are read off the highest-ranked modifier giving them (`Modifier.Priority`).
	 */
	GetAttackAnimationPoint(baseAnimationPoint: number): number
	/**
	 * The unit's attack speed as the game reckons it: the bonuses (`ATTACKSPEED_BONUS_CONSTANT`,
	 * slows scaled by the lowest `ATTACKSPEED_REDUCTION_PERCENTAGE` and, under
	 * `SLOW_RESISTANCE_APPLIES_TO_ATTACKS`, slow resistance) and agility's together no lower than
	 * `AttackSpeedData.LowestBonus`, times `ATTACKSPEED_PERCENTAGE`, within `AttackSpeedData.Min`
	 * and `Max` unless a modifier lifts that, no more than 100 times `ATTACKSPEED_ABSOLUTE_MAX`.
	 * 100 times a base override (`ATTACKSPEED_BASE_OVERRIDE`) stands for all of it.
	 * @param baseAttackSpeed Base attack speed with agility's (`Unit.BaseAttackSpeedIncrease`).
	 */
	GetAttackSpeed(baseAttackSpeed: number): number
	/**
	 * The unit's attack range from `baseRange`, hulls left out: plus the highest unique bonus
	 * (`ATTACK_RANGE_BONUS_UNIQUE`) and the bonuses (`ATTACK_RANGE_BONUS`), times the percentages
	 * (`ATTACK_RANGE_BONUS_PERCENTAGE`), no less than the highest `MIN_ATTACK_RANGE`. The highest
	 * `MAX_ATTACK_RANGE` above 0 stands for all of it.
	 */
	GetAttackRange(baseRange: number): number
	/**
	 * The unit's turn rate from `baseTurnRate`: plus the bonuses (`TURN_RATE_CONSTANT`), times
	 * `1 + p / 100` for each percent `p` of `TURN_RATE_PERCENTAGE`, so slows multiply: 70% and 50%
	 * leave 0.15 of the rate.
	 */
	GetTurnRate(baseTurnRate: number): number
	/**
	 * The cast range of a spell of `baseCastRange` with the unit's bonuses (`Ability.CastRange`):
	 * plus the highest `CAST_RANGE_BONUS`, the highest `CAST_RANGE_BONUS_TARGET` and each
	 * `CAST_RANGE_BONUS_STACKING`, times the percentages (`CAST_RANGE_BONUS_PERCENTAGE`). Cuts
	 * stop at 150, or at `baseCastRange` where that is less, and never touch a base of 0.
	 * @param ability The ability cast: a bonus its kind takes none of is left out.
	 */
	GetCastRangeBonus(baseCastRange: number, ability?: Ability): number
	/**
	 * The unit's move speed from `baseSpeed` as the game reckons it: plus the constant bonuses,
	 * times the percentages, plus what comes after them; no more than the limit
	 * (`MoveSpeedData.Max`, moved or lifted by modifiers) and no less than the floor (`Min` or
	 * `MOVESPEED_MIN_OVERRIDE`, raised by slow resistance); then an absolute speed where a modifier
	 * sets one, and `MOVESPEED_LIMIT`. Slows count cut by slow resistance and the lowest
	 * `MOVESPEED_REDUCTION_PERCENTAGE`, and not at all on an unslowable unit.
	 * @param isUnslowable Leaves the slows out, and `MOVESPEED_LIMIT` with them.
	 * @param extraPercentage Percent more: a buff not yet on the unit (`Unit.MoveSpeedWith`).
	 * @param extraSlow Percent less, negative: slows on their way (`Unit.MoveSpeedAt`), cut alike.
	 * @param extraAfter Speed added after the percentages and to the limit alike, as a current's bonus
	 * is (`Unit.TimeToReach`).
	 */
	GetMoveSpeed(baseSpeed: number, isUnslowable?: boolean, extraPercentage?: number, extraSlow?: number, extraAfter?: number): number
	/**
	 * The unit's armor from `baseArmor` with its modifiers, as the game reckons it: its base and
	 * agility's (`GetBaseBonusPhysicalArmor`) and, but on an illusion, its bonus armor - what adds up
	 * and the highest unique ones, times the total percentage when above none, then what comes after
	 * (`PHYSICAL_ARMOR_BONUS_POST`), all of it no lower than a minimum armor a modifier gives
	 * (`MIN_PHYSICAL_ARMOR`).
	 */
	GetPhysicalArmor(baseArmor: number): number
	/**
	 * The unit's magic resistance, a share, from `baseResist` in percent: plus what adds to it
	 * directly (`MAGICAL_RESISTANCE_DIRECT_MODIFICATION`), then each bonus, the highest unique one
	 * and the lowest Decrepify kind resisting their share of what the others leave. An illusion
	 * takes its own bonuses (`MAGICAL_RESISTANCE_BONUS_ILLUSIONS`) and no unique one.
	 * @param ignoreMagicResist Leaves out what spell immunity adds (Blade Fury's resistance).
	 */
	GetMagicResistance(baseResist: number, ignoreMagicResist?: boolean): number
	/**
	 * What the unit's attack adds to the armor of `target` for that attack: the lowest
	 * `PREATTACK_PHYSICAL_ARMOR_BONUS_TARGET` other than 0, so of Desolator's and Blight Stone's the
	 * stronger counts, plus each of its stacking kind. `Unit.GetEffectiveDamageResist` adds it to
	 * the target's armor.
	 */
	GetPredictiveArmor(target: Unit): number
	/**
	 * The factor on the unit's armor against the attacks of `target`, while that armor is above 0: 1
	 * plus the sum of `PHYSICAL_ARMOR_PIERCING_PERCENTAGE_TARGET` on the unit over 100, a piercing
	 * percent negative (Clinkz's Infernal Shred). `Unit.GetEffectiveDamageResist` reads it on the
	 * attacked unit.
	 */
	GetPiercingArmor(target: Unit): number
	/**
	 * The unit's vision range from `baseVision`: `GetNightTimeVisionRange` when `isNight`,
	 * `GetDayTimeVisionRange` otherwise.
	 */
	GetTimeVisionRange(baseVision: number, isNight: boolean, ignoreFixedVision?: boolean): number
	/**
	 * The unit's night vision range from `baseVision`: plus the night bonuses
	 * (`BONUS_NIGHT_VISION`), times the percentages (`BONUS_VISION_PERCENTAGE`), plus the highest
	 * `BONUS_NIGHT_VISION_UNIQUE`; no more than a fixed night vision a modifier sets
	 * (`FIXED_NIGHT_VISION`) unless `ignoreFixedVision`. At least 200 while above 0.
	 */
	GetNightTimeVisionRange(baseVision: number, ignoreFixedVision?: boolean): number
	/**
	 * The unit's day vision range from `baseVision`: plus the day bonuses (`BONUS_DAY_VISION`),
	 * times the percentages (`BONUS_VISION_PERCENTAGE`, `BONUS_DAY_VISION_PERCENTAGE`); no more
	 * than a fixed day vision a modifier sets (`FIXED_DAY_VISION`) unless `ignoreFixedVision`. At
	 * least 200 while above 0.
	 */
	GetDayTimeVisionRange(baseVision: number, ignoreFixedVision?: boolean): number
	/**
	 * What the unit's shields take off a blow of `damage` of `damageType` from `source`: the
	 * highest `TOTAL_CONSTANT_BLOCK` plus each `TOTAL_CONSTANT_BLOCK_STACKING`, and of physical
	 * damage each `PHYSICAL_CONSTANT_BLOCK_SPECIAL`, of magical the highest
	 * `MAGICAL_CONSTANT_BLOCK`. 0 while `Unshielded`. With `isRaw`, `GetRawDamageBlock` instead.
	 */
	GetDamageBlock(damage: number, damageType: DAMAGE_TYPES, isRaw: boolean, source?: Unit): number
	/**
	 * What the unit's barriers of `damageType` can still take of a blow as large as any, as they
	 * stand: a magical one's (Pipe), a physical one's (Crystal Nova), for `NONE` one's taking every
	 * kind (Aphotic Shield) - the highest, with those that stack.
	 */
	GetBarrier(damageType: DAMAGE_TYPES): number
	/**
	 * What the unit's blocks take off a blow of `rawDamage` before its resistances: of magical
	 * damage the highest `RAW_MAGICAL_CONSTANT_BLOCK` (Infused Raindrop's), of any other type 0.
	 */
	GetRawDamageBlock(rawDamage: number, damageType: DAMAGE_TYPES): number
	/**
	 * The speed of the unit's attack projectile from `baseSpeed`: plus the bonuses
	 * (`PROJECTILE_SPEED_BONUS`), times the percentages (`PROJECTILE_SPEED_BONUS_PERCENTAGE`), the
	 * negative ones of both left out; never below 0.
	 */
	GetAttackProjectileSpeed(baseSpeed: number): number
	/**
	 * The physical damage the unit's blocks take off an attack: the highest
	 * `PHYSICAL_CONSTANT_BLOCK` (Kraken Shell, Crimson Guard), or a melee hero's innate block when
	 * larger, plus each `PHYSICAL_CONSTANT_BLOCK_BONUS`. 0 for a unit that is no hero, and for any
	 * other damage type.
	 * @param damageValue The roll: a block that comes on a chance counts whole for the minimum (the
	 * default), at its chance for the average, not at all for the maximum (`Modifier.BlockShare`).
	 * @param breaks For an attack that breaks the unit first (`IModifierParams.Breaks`).
	 * @param source The attacker, for a block that tells heroes apart (Poor Man's Shield).
	 */
	GetPassiveDamageBlock(damageType: DAMAGE_TYPES, damageValue?: ATTACK_DAMAGE_STRENGTH, breaks?: boolean, source?: Unit): number
	/**
	 * The multiplier the unit's critical strikes put on its attack on `target`: the
	 * `CRITICAL_STRIKE_BONUS` percents added up, over 100, no less than 1.
	 */
	GetCritDamageBonus(target: Unit): number
	/**
	 * The critical multiplier the unit's modifiers put on attacks of `target` on it: the
	 * `PREATTACK_TARGET_CRITICALSTRIKE` percents added up (Phantom Assassin's Mark of Death), over
	 * 100, no less than 1.
	 */
	GetCritDamageBonusTarget(target: Unit): number
	/**
	 * The factor on the raw damage of attacks of `target` on the unit: 1 plus the
	 * `PREATTACK_RAW_INCOMING_DAMAGE_PERCENTAGE` percents added up over 100 (a siege creep's
	 * penalty).
	 */
	GetIncomingRawAttackDamage(target: Unit): number
	/**
	 * The factor on attacks of `target` on the unit: with `isRaw`, `GetIncomingRawAttackDamage`;
	 * else 1 plus the `PREATTACK_INCOMING_DAMAGE_PERCENTAGE` percents added up over 100, times the
	 * same of `PROCATTACK_INCOMING_DAMAGE_PERCENTAGE`.
	 */
	GetIncomingAttackDamage(target: Unit, isRaw: boolean): number
	/**
	 * The share of damage of `damageType` from `target` the unit takes: its incoming damage
	 * (`INCOMING_DAMAGE_PERCENTAGE`), of physical the physical's, and an illusion's
	 * (`INCOMING_DAMAGE_ILLUSION`), no less than none: reductions that add up past 100 percent (Aeon
	 * Disk's with any other) heal nothing. The game takes the illusion's off a blow after a barrier
	 * (`INCOMING_DAMAGE_CONSTANT`) took its part, the SDK's barriers come off after it.
	 */
	GetIncomingDamage(target: Unit, damageType: DAMAGE_TYPES, rawDamage?: number, breaks?: boolean, isAttack?: boolean): number
	/**
	 * The share of its damage on `target` the unit deals, spells and attacks alike: the total
	 * outgoing damage (`TOTALDAMAGEOUTGOING_PERCENTAGE`) times an illusion's
	 * (`DAMAGEOUTGOING_PERCENTAGE_ILLUSION`) and, of physical damage, the physical
	 * (`PHYSICALDAMAGEOUTGOING_PERCENTAGE`). What changes only its attacks
	 * (`DAMAGEOUTGOING_PERCENTAGE`) is in `GetPreAttackDamageBonus`.
	 * @param isAttack For an attack's damage (`IModifierParams.IsAttack`).
	 * @param illusionShare False leaves the illusion's share out, as `Unit.GetAttackDamage` does
	 * for the mana an attack burns (`GetProcAttackFeedback`).
	 */
	GetOutgoingDamage(target: Unit, damageType: DAMAGE_TYPES, isAttack?: boolean, illusionShare?: boolean): number
	/**
	 * The bonus damage the unit's attack on `target` gets after its crit and its outgoing damage
	 * (`PREATTACK_BONUS_DAMAGE_POST_CRIT`): Shadow Blade's and Silver Edge's break, Wind Walk's.
	 */
	GetPostCritAttackDamageBonus(target: Unit): number
	/**
	 * The physical damage of the mana the unit's blow on `target` burns as it lands
	 * (`PROCATTACK_FEEDBACK`): Mana Break's, Diffusal Blade's.
	 */
	GetProcAttackFeedback(target: Unit, rawDamageBase: number): number
	/**
	 * What the procs of the unit's attack on `target` add of `damageType`; of physical damage the
	 * burnt mana's (`GetProcAttackFeedback`) too unless `withFeedback` is false.
	 */
	GetProcAttackDamageBonus(target: Unit, damageType: DAMAGE_TYPES, rawDamageBase: number, withFeedback?: boolean): number
	/**
	 * What the unit's modifiers add to an attack of `baseDamage` on `target`: the bonus damage and the
	 * base damage percent of `baseDamage` (`BASEDAMAGEOUTGOING_PERCENTAGE`), then the share of it dealt -
	 * the outgoing damage of attacks (`DAMAGEOUTGOING_PERCENTAGE`, `PREATTACK_BONUS_DAMAGE_PERCENTAGE`)
	 * times each multiplier (`DAMAGEOUTGOING_PERCENTAGE_MULTIPLICATIVE`). An illusion takes no bonus
	 * damage, the percent only when strong. Without `baseDamage`, the bonus over the minimum roll.
	 */
	GetPreAttackDamageBonus(baseDamage?: number, target?: Unit): number
	/**
	 * Whether the unit takes no damage of `damageType` from `target` at all
	 * (`ABSOLUTE_NO_DAMAGE_PHYSICAL`, `_MAGICAL`, `_PURE`); true for any other damage type.
	 */
	GetAbsoluteNoDamage(damageType: DAMAGE_TYPES, target: Unit): boolean
	/**
	 * What the unit's modifiers leave of any health restored to it, lifesteal too: 1 with nothing on
	 * it, 0.5 under Eye of Skadi's cold. The cuts (`RESTORATION_AMPLIFICATION` below 0) each take
	 * their share of what the others leave, the bonuses with the highest unique one (Sange) likewise
	 * add up to one, and the cut comes off the bonus; never below 0. A debuff-immune unit's debuffs
	 * cut nothing.
	 */
	get RestorationAmplification(): number
	/**
	 * What the unit gets of a heal, a share: `RestorationAmplification` with what its modifiers add
	 * to heals alone (`HEAL_AMPLIFY_PERCENTAGE_TARGET`: Shallow Grave); 2 at most. The healer's
	 * `HealingGiven` multiplies it.
	 */
	get HealAmplification(): number
	/**
	 * What the unit's modifiers make of a heal it gives, to itself too, a share: 1 with none, 1.1
	 * with a Holy Locket (`HEAL_AMPLIFY_PERCENTAGE_SOURCE`); they add up, never below 0.
	 */
	get HealingGiven(): number
	/** `baseRegen` plus what the unit's modifiers add to it (`HEALTH_REGEN_CONSTANT`), amplified. */
	GetHealthRegen(baseRegen: number): number
	/**
	 * The highest value the handlers of `eModifierfunction` on the unit give, negative ones
	 * included; 0 without one. A handler is passed over when its modifier flags the value off (a
	 * passive under Break) unless `ignoreFlags`, when the filter of `params` leaves it out, or when
	 * its modifier is gone by the time `ReadAt` set. Every handler is asked with `params`.
	 */
	GetConstantFirstInternal(eModifierfunction: EModifierfunction, ignoreFlags?: boolean, params?: IModifierParams): number
	/**
	 * The value of a property the game takes one handler's value of - a base attack time, an
	 * attack point: the handler of the modifier ranked highest (`Modifier.Priority`), the one
	 * added first among equals, gives it whatever it is; 0 when its flag or the filter
	 * (`IModifierParams.ImmuneFilter`) leaves it out, or without any.
	 */
	GetConstantByPriorityInternal(eModifierfunction: EModifierfunction, params?: IModifierParams): number
	/**
	 * The lowest value other than 0 the handlers of `eModifierfunction` give; 0 without one.
	 * Handlers are passed over as in `GetConstantFirstInternal`.
	 */
	GetConstantLowestInternal(eModifierfunction: EModifierfunction, ignoreFlags?: boolean, params?: IModifierParams): number
	/**
	 * The highest value the handlers of `eModifierfunction` give, no lower than 0. Handlers are
	 * passed over as in `GetConstantFirstInternal`.
	 */
	GetConstantHighestInternal(eModifierfunction: EModifierfunction, ignoreFlags?: boolean, params?: IModifierParams): number
	/**
	 * The values the handlers of `eModifierfunction` give, added up: a positive one times
	 * `multiplier`, a negative one times `incoming`, which by default leaves it out. Handlers are
	 * passed over as in `GetConstantFirstInternal`.
	 */
	GetConditionalAdditiveInternal(eModifierfunction: EModifierfunction, ignoreFlags?: boolean, multiplier?: number, incoming?: number, params?: IModifierParams): number
	/**
	 * A factor from the percents the handlers of `eModifierfunction` give: 1 plus their sum over
	 * 100, a positive one times `multiplier`, a negative one times `reduction`, which by default
	 * leaves it out; 1 without any. Handlers are passed over as in `GetConstantFirstInternal`.
	 */
	GetConditionalPercentageInternal(eModifierfunction: EModifierfunction, ignoreFlags?: boolean, multiplier?: number, reduction?: number, params?: IModifierParams): number
	/**
	 * The lowest percent the handlers of `eModifierfunction` give, over 100 and no higher than 1;
	 * 1 without any. Handlers are passed over as in `GetConstantFirstInternal`.
	 */
	GetPercentageLowestInternal(eModifierfunction: EModifierfunction, ignoreFlags?: boolean, params?: IModifierParams): number
	/**
	 * The highest percent the handlers of `eModifierfunction` give, over 100 and no lower than 1;
	 * 1 without any. Handlers are passed over as in `GetConstantFirstInternal`.
	 */
	GetPercentageHighestInternal(eModifierfunction: EModifierfunction, ignoreFlags?: boolean, params?: IModifierParams): number
	/**
	 * The product of one plus `sign` times each handler's percent of `eModifierfunction` - one
	 * minus each for a `sign` of -1 -; 1 without any.
	 */
	GetPercentageProductInternal(eModifierfunction: EModifierfunction, params?: IModifierParams, sign?: number): number
	/** Whether a modifier on the unit gives `eModifierfunction`, gone or flagged ones too. */
	HasHandlers(eModifierfunction: EModifierfunction): boolean
	/**
	 * 2 less the share the percents `v` the handlers of `eModifierfunction` give leave together,
	 * the product of `1 - v / 100`; 1 without any, 2 once one is above 99.99. With
	 * `applyOnlyPositive` only positive percents count; with `isNegative` only negative ones, each
	 * as `1 + v / 100`. Handlers are passed over as in `GetConstantFirstInternal`.
	 * @example
	 * const castTimeLeft = 2 - hero.ModifierManager.GetPercentageMultiplicativeInternal(
	 * 	EModifierfunction.MODIFIER_PROPERTY_CASTTIME_PERCENTAGE
	 * )
	 */
	GetPercentageMultiplicativeInternal(eModifierfunction: EModifierfunction, ignoreFlags?: boolean, isNegative?: boolean, applyOnlyPositive?: boolean, params?: IModifierParams): number
	/**
	 * The modifiers on the unit that declare `key`, as the game's own declare it: a property they
	 * give a value of (`Modifier.DeclaredFunction`) or an event they act on
	 * (`Modifier.DeclaredEvents`) - what asks after one effect visits these, not every modifier.
	 * @example
	 * const shells = enemy.ModifierManager.Declaring(
	 * 	EModifierfunction.MODIFIER_PROPERTY_REFLECT_SPELL
	 * )
	 */
	Declaring(key: EModifierfunction): readonly Modifier[]
	/**
	 * Pushes into `out` the game times after `from` and before `to` at which a modifier giving a
	 * property `GetMoveSpeed` reads runs out (`Modifier.DieTime`), a time possibly more than once.
	 * Returns whether any such modifier is still on after `from`, where its value may also fade
	 * meanwhile (Viper Strike's slow). Auras and modifiers without a duration are left out.
	 * @example
	 * const ends: number[] = []
	 * const varies = enemy.ModifierManager.MoveSpeedChanges(now, now + 2, ends)
	 */
	MoveSpeedChanges(from: number, to: number, out: number[]): boolean
	/** The game time this unit's values are read for: `ReadingAt`, the same for every unit. */
	get ReadsAt(): number
	/**
	 * Adds `modifier` to `Declaring` under each property of `functions` and each of `events` when
	 * `isCreate`, removes it otherwise; one that fades the unit (`Modifier.FadesParent`) declares
	 * `MODIFIER_PROPERTY_INVISIBILITY_LEVEL` too. `Modifier` calls it as it comes, changes and
	 * goes.
	 */
	DeclareInternal(modifier: Modifier, functions: Nullable<ModifierMapFieldHandler>, events: Nullable<readonly EModifierfunction[]>, isCreate: boolean): void
	/**
	 * Keeps `modifier` in `Timed` while `on` and its duration is above 0, takes it out otherwise.
	 * `Modifier` calls it as it comes, changes and goes.
	 */
	TimeInternal(modifier: Modifier, on: boolean): void
	/**
	 * Adds the property handlers `eModifierfunctions` of `modifier` to those the unit's values are
	 * read from when `isCreate`, removes them otherwise. `Modifier` calls it as it comes and goes.
	 */
	AddOrRemoveInternal(eModifierfunctions: Nullable<ModifierMapFieldHandler>, isCreate: boolean, modifier: Modifier): void
}
