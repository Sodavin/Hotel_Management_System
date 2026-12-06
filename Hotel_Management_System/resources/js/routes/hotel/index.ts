import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import suites6504f0 from './suites'
import facilities from './facilities'
import contact50a660 from './contact'
import concierge211d26 from './concierge'
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::suites
 * @see app/Http/Controllers/Hotel/HotelPageController.php:19
 * @route '/suites'
 */
export const suites = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: suites.url(options),
    method: 'get',
})

suites.definition = {
    methods: ["get","head"],
    url: '/suites',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::suites
 * @see app/Http/Controllers/Hotel/HotelPageController.php:19
 * @route '/suites'
 */
suites.url = (options?: RouteQueryOptions) => {
    return suites.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::suites
 * @see app/Http/Controllers/Hotel/HotelPageController.php:19
 * @route '/suites'
 */
suites.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: suites.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::suites
 * @see app/Http/Controllers/Hotel/HotelPageController.php:19
 * @route '/suites'
 */
suites.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: suites.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::suites
 * @see app/Http/Controllers/Hotel/HotelPageController.php:19
 * @route '/suites'
 */
    const suitesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: suites.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::suites
 * @see app/Http/Controllers/Hotel/HotelPageController.php:19
 * @route '/suites'
 */
        suitesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: suites.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::suites
 * @see app/Http/Controllers/Hotel/HotelPageController.php:19
 * @route '/suites'
 */
        suitesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: suites.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    suites.form = suitesForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::destinations
 * @see app/Http/Controllers/Hotel/HotelPageController.php:118
 * @route '/destinations'
 */
export const destinations = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: destinations.url(options),
    method: 'get',
})

destinations.definition = {
    methods: ["get","head"],
    url: '/destinations',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::destinations
 * @see app/Http/Controllers/Hotel/HotelPageController.php:118
 * @route '/destinations'
 */
destinations.url = (options?: RouteQueryOptions) => {
    return destinations.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::destinations
 * @see app/Http/Controllers/Hotel/HotelPageController.php:118
 * @route '/destinations'
 */
destinations.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: destinations.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::destinations
 * @see app/Http/Controllers/Hotel/HotelPageController.php:118
 * @route '/destinations'
 */
destinations.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: destinations.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::destinations
 * @see app/Http/Controllers/Hotel/HotelPageController.php:118
 * @route '/destinations'
 */
    const destinationsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: destinations.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::destinations
 * @see app/Http/Controllers/Hotel/HotelPageController.php:118
 * @route '/destinations'
 */
        destinationsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: destinations.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::destinations
 * @see app/Http/Controllers/Hotel/HotelPageController.php:118
 * @route '/destinations'
 */
        destinationsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: destinations.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    destinations.form = destinationsForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::experiences
 * @see app/Http/Controllers/Hotel/HotelPageController.php:203
 * @route '/experiences'
 */
export const experiences = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: experiences.url(options),
    method: 'get',
})

experiences.definition = {
    methods: ["get","head"],
    url: '/experiences',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::experiences
 * @see app/Http/Controllers/Hotel/HotelPageController.php:203
 * @route '/experiences'
 */
experiences.url = (options?: RouteQueryOptions) => {
    return experiences.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::experiences
 * @see app/Http/Controllers/Hotel/HotelPageController.php:203
 * @route '/experiences'
 */
experiences.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: experiences.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::experiences
 * @see app/Http/Controllers/Hotel/HotelPageController.php:203
 * @route '/experiences'
 */
experiences.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: experiences.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::experiences
 * @see app/Http/Controllers/Hotel/HotelPageController.php:203
 * @route '/experiences'
 */
    const experiencesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: experiences.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::experiences
 * @see app/Http/Controllers/Hotel/HotelPageController.php:203
 * @route '/experiences'
 */
        experiencesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: experiences.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::experiences
 * @see app/Http/Controllers/Hotel/HotelPageController.php:203
 * @route '/experiences'
 */
        experiencesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: experiences.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    experiences.form = experiencesForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::reviews
 * @see app/Http/Controllers/Hotel/HotelPageController.php:208
 * @route '/reviews'
 */
export const reviews = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reviews.url(options),
    method: 'get',
})

reviews.definition = {
    methods: ["get","head"],
    url: '/reviews',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::reviews
 * @see app/Http/Controllers/Hotel/HotelPageController.php:208
 * @route '/reviews'
 */
reviews.url = (options?: RouteQueryOptions) => {
    return reviews.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::reviews
 * @see app/Http/Controllers/Hotel/HotelPageController.php:208
 * @route '/reviews'
 */
reviews.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reviews.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::reviews
 * @see app/Http/Controllers/Hotel/HotelPageController.php:208
 * @route '/reviews'
 */
reviews.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: reviews.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::reviews
 * @see app/Http/Controllers/Hotel/HotelPageController.php:208
 * @route '/reviews'
 */
    const reviewsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: reviews.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::reviews
 * @see app/Http/Controllers/Hotel/HotelPageController.php:208
 * @route '/reviews'
 */
        reviewsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reviews.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::reviews
 * @see app/Http/Controllers/Hotel/HotelPageController.php:208
 * @route '/reviews'
 */
        reviewsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reviews.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    reviews.form = reviewsForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::about
 * @see app/Http/Controllers/Hotel/HotelPageController.php:213
 * @route '/about'
 */
export const about = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: about.url(options),
    method: 'get',
})

about.definition = {
    methods: ["get","head"],
    url: '/about',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::about
 * @see app/Http/Controllers/Hotel/HotelPageController.php:213
 * @route '/about'
 */
about.url = (options?: RouteQueryOptions) => {
    return about.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::about
 * @see app/Http/Controllers/Hotel/HotelPageController.php:213
 * @route '/about'
 */
about.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: about.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::about
 * @see app/Http/Controllers/Hotel/HotelPageController.php:213
 * @route '/about'
 */
about.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: about.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::about
 * @see app/Http/Controllers/Hotel/HotelPageController.php:213
 * @route '/about'
 */
    const aboutForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: about.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::about
 * @see app/Http/Controllers/Hotel/HotelPageController.php:213
 * @route '/about'
 */
        aboutForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: about.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::about
 * @see app/Http/Controllers/Hotel/HotelPageController.php:213
 * @route '/about'
 */
        aboutForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: about.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    about.form = aboutForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::contact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:228
 * @route '/contact'
 */
export const contact = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: contact.url(options),
    method: 'get',
})

contact.definition = {
    methods: ["get","head"],
    url: '/contact',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::contact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:228
 * @route '/contact'
 */
contact.url = (options?: RouteQueryOptions) => {
    return contact.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::contact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:228
 * @route '/contact'
 */
contact.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: contact.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::contact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:228
 * @route '/contact'
 */
contact.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: contact.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::contact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:228
 * @route '/contact'
 */
    const contactForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: contact.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::contact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:228
 * @route '/contact'
 */
        contactForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: contact.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::contact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:228
 * @route '/contact'
 */
        contactForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: contact.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    contact.form = contactForm
/**
* @see \App\Http\Controllers\Hotel\ConciergeController::concierge
 * @see app/Http/Controllers/Hotel/ConciergeController.php:17
 * @route '/concierge'
 */
export const concierge = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: concierge.url(options),
    method: 'get',
})

concierge.definition = {
    methods: ["get","head"],
    url: '/concierge',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\ConciergeController::concierge
 * @see app/Http/Controllers/Hotel/ConciergeController.php:17
 * @route '/concierge'
 */
concierge.url = (options?: RouteQueryOptions) => {
    return concierge.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\ConciergeController::concierge
 * @see app/Http/Controllers/Hotel/ConciergeController.php:17
 * @route '/concierge'
 */
concierge.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: concierge.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\ConciergeController::concierge
 * @see app/Http/Controllers/Hotel/ConciergeController.php:17
 * @route '/concierge'
 */
concierge.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: concierge.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\ConciergeController::concierge
 * @see app/Http/Controllers/Hotel/ConciergeController.php:17
 * @route '/concierge'
 */
    const conciergeForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: concierge.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\ConciergeController::concierge
 * @see app/Http/Controllers/Hotel/ConciergeController.php:17
 * @route '/concierge'
 */
        conciergeForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: concierge.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\ConciergeController::concierge
 * @see app/Http/Controllers/Hotel/ConciergeController.php:17
 * @route '/concierge'
 */
        conciergeForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: concierge.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    concierge.form = conciergeForm
const hotel = {
    suites: Object.assign(suites, suites6504f0),
facilities: Object.assign(facilities, facilities),
destinations: Object.assign(destinations, destinations),
experiences: Object.assign(experiences, experiences),
reviews: Object.assign(reviews, reviews),
about: Object.assign(about, about),
contact: Object.assign(contact, contact50a660),
concierge: Object.assign(concierge, concierge211d26),
}

export default hotel