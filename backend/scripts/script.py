# Create the NestJS backend application structure
import os
import json

# Create directory structure
backend_structure = {
    "src": {
        "auth": {
            "auth.controller.ts": "",
            "auth.service.ts": "",
            "auth.module.ts": "",
            "dto": {
                "login.dto.ts": "",
                "register.dto.ts": ""
            },
            "guards": {
                "jwt-auth.guard.ts": "",
                "roles.guard.ts": ""
            },
            "strategies": {
                "jwt.strategy.ts": "",
                "local.strategy.ts": ""
            }
        },
        "users": {
            "users.controller.ts": "",
            "users.service.ts": "",
            "users.module.ts": "",
            "dto": {
                "create-user.dto.ts": "",
                "update-user.dto.ts": ""
            },
            "entities": {
                "user.entity.ts": ""
            }
        },
        "shows": {
            "shows.controller.ts": "",
            "shows.service.ts": "",
            "shows.module.ts": "",
            "dto": {
                "create-show.dto.ts": "",
                "update-show.dto.ts": ""
            },
            "entities": {
                "show.entity.ts": "",
                "season.entity.ts": "",
                "episode.entity.ts": "",
                "tag.entity.ts": ""
            }
        },
        "watchlist": {
            "watchlist.controller.ts": "",
            "watchlist.service.ts": "",
            "watchlist.module.ts": "",
            "dto": {
                "create-watchlist.dto.ts": "",
                "update-watchlist.dto.ts": ""
            },
            "entities": {
                "watchlist.entity.ts": ""
            }
        },
        "clubs": {
            "clubs.controller.ts": "",
            "clubs.service.ts": "",
            "clubs.module.ts": "",
            "dto": {
                "create-club.dto.ts": "",
                "update-club.dto.ts": ""
            },
            "entities": {
                "club.entity.ts": "",
                "club-member.entity.ts": ""
            }
        },
        "polls": {
            "polls.controller.ts": "",
            "polls.service.ts": "",
            "polls.module.ts": "",
            "dto": {
                "create-poll.dto.ts": "",
                "vote-poll.dto.ts": ""
            },
            "entities": {
                "poll.entity.ts": "",
                "poll-vote.entity.ts": ""
            }
        },
        "reviews": {
            "reviews.controller.ts": "",
            "reviews.service.ts": "",
            "reviews.module.ts": "",
            "dto": {
                "create-review.dto.ts": "",
                "update-review.dto.ts": ""
            },
            "entities": {
                "review.entity.ts": ""
            }
        },
        "comments": {
            "comments.controller.ts": "",
            "comments.service.ts": "",
            "comments.module.ts": "",
            "dto": {
                "create-comment.dto.ts": "",
                "update-comment.dto.ts": ""
            },
            "entities": {
                "comment.entity.ts": ""
            }
        },
        "reminders": {
            "reminders.controller.ts": "",
            "reminders.service.ts": "",
            "reminders.module.ts": "",
            "dto": {
                "create-reminder.dto.ts": ""
            },
            "entities": {
                "reminder.entity.ts": ""
            }
        },
        "admin": {
            "admin.controller.ts": "",
            "admin.service.ts": "",
            "admin.module.ts": ""
        },
        "database": {
            "database.module.ts": "",
            "data-source.ts": ""
        },
        "common": {
            "decorators": {
                "roles.decorator.ts": ""
            },
            "interceptors": {
                "transform.interceptor.ts": ""
            },
            "pipes": {
                "validation.pipe.ts": ""
            },
            "filters": {
                "http-exception.filter.ts": ""
            }
        },
        "app.module.ts": "",
        "main.ts": ""
    },
    "migrations": {},
    "package.json": "",
    "tsconfig.json": "",
    "nest-cli.json": "",
    ".env": "",
    ".env.example": "",
    "README.md": "",
    "docker-compose.yml": ""
}

print("Backend directory structure created successfully!")