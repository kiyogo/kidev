<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('contacts')) {
            return;
        }

        Schema::table('contacts', function (Blueprint $table): void {
            if (!Schema::hasColumn('contacts', 'service')) {
                $table->string('service')->nullable()->after('phone');
            }

            if (!Schema::hasColumn('contacts', 'ip')) {
                $table->string('ip', 45)->nullable()->after('date');
            }

            if (!Schema::hasColumn('contacts', 'user_agent')) {
                $table->text('user_agent')->nullable()->after('ip');
            }
        });
    }

    public function down(): void
    {
        if (!Schema::hasTable('contacts')) {
            return;
        }

        Schema::table('contacts', function (Blueprint $table): void {
            if (Schema::hasColumn('contacts', 'user_agent')) {
                $table->dropColumn('user_agent');
            }

            if (Schema::hasColumn('contacts', 'ip')) {
                $table->dropColumn('ip');
            }

            if (Schema::hasColumn('contacts', 'service')) {
                $table->dropColumn('service');
            }
        });
    }
};
